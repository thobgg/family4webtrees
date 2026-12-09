<?php

declare(strict_types=1);

namespace Thobgg\Family4Webtrees;

use Fisharebest\Webtrees\Auth;
use Fisharebest\Webtrees\DB;
use Fisharebest\Webtrees\FlashMessages;
use Fisharebest\Webtrees\Http\RequestHandlers\HomePage;
use Fisharebest\Webtrees\Http\RequestHandlers\TreePage;
use Fisharebest\Webtrees\I18N;
use Fisharebest\Webtrees\Module\AbstractModule;
use Fisharebest\Webtrees\Module\ModuleConfigInterface;
use Fisharebest\Webtrees\Module\ModuleConfigTrait;
use Fisharebest\Webtrees\Module\ModuleCustomInterface;
use Fisharebest\Webtrees\Module\ModuleCustomTrait;
use Fisharebest\Webtrees\Module\ModuleFooterInterface;
use Fisharebest\Webtrees\Module\DescendancyChartModule;
use Fisharebest\Webtrees\Module\IndividualListModule;
use Fisharebest\Webtrees\Module\MediaListModule;
use Fisharebest\Webtrees\Module\ModuleChartInterface;
use Fisharebest\Webtrees\Module\ModuleListInterface;
use Fisharebest\Webtrees\Module\ModuleMenuInterface;
use Fisharebest\Webtrees\Module\SearchMenuModule;
use Fisharebest\Webtrees\Module\SourceListModule;
use Fisharebest\Webtrees\Module\PedigreeChartModule;
use Fisharebest\Webtrees\Module\PlaceHierarchyListModule;
use Fisharebest\Webtrees\Http\Exceptions\HttpAccessDeniedException;
use Fisharebest\Webtrees\Http\RequestHandlers\ContactPage;
use Fisharebest\Webtrees\Http\RequestHandlers\MessagePage;
use Fisharebest\Webtrees\Services\MessageService;
use Fisharebest\Webtrees\Services\UserService;
use Fisharebest\Webtrees\Contracts\UserInterface;
use Fisharebest\Webtrees\User;
use Fisharebest\Webtrees\Module\ModuleMapProviderInterface;
use Fisharebest\Webtrees\Module\ModuleFooterTrait;
use Fisharebest\Webtrees\Registry;
use Fisharebest\Webtrees\Services\ModuleService;
use Fisharebest\Webtrees\Services\TreeService;
use Fisharebest\Webtrees\Session;
use Fisharebest\Webtrees\Site;
use Fisharebest\Webtrees\Tree;
use Fisharebest\Webtrees\Validator;
use Fisharebest\Webtrees\View;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;

use function e;
use function redirect;
use function response;
use function route;

/**
 * Eine zusaetzliche Ansicht fuer Besucher. Das Modul liefert die Seiten aus (Kopf mit Titel, Beschreibung und
 * Vorschaubild vom Server); die Daten holt der Browser ueber das Modul api4webtrees, mit den Rechten des Besuchers.
 * webtrees selbst bleibt unveraendert und von jeder Seite aus erreichbar.
 */
class Family4WebtreesModule extends AbstractModule implements ModuleCustomInterface, ModuleConfigInterface, ModuleFooterInterface, MiddlewareInterface
{
    use ModuleCustomTrait;
    use ModuleConfigTrait;
    use ModuleFooterTrait;

    private const string API_MODULE = '_api4webtrees_';
    private const int    API_LEVEL  = 53;

    // Texte des Servers: Schluessel ist der deutsche Text, %s ein Platzhalter. Die Texte der Seiten stehen in texte.js.
    private const array TEXTS = ['en' => [
        'Eine zusätzliche Ansicht des Stammbaums für Besucher.' => 'An additional view of the family tree for visitors.',
        'Ahnentafel von %s'      => 'Ancestor chart of %s',
        'Nachkommen von %s'      => 'Descendants of %s',
        'Quellen'                => 'Sources',
        'Suche'                  => 'Search',
        'Familie %s'             => 'The family of %s',
        'Personen'               => 'People',
        'Orte'                   => 'Places',
        'Bilder'                 => 'Pictures',
        'Daten und Verwaltung:'  => 'Data and administration:',
        'Klassische Ansicht'     => 'Classic view',
        'Anmelden'               => 'Sign in',
        'Lädt …'                 => 'Loading …',
        'Diese Ansicht braucht das Modul api4webtrees ab Stufe %s.' => 'This view needs the api4webtrees module, level %s or higher.',
        'Bitte installieren und einschalten.' => 'Please install and enable it.',
        'Ansicht für Besucher'   => 'View for visitors',
        'Die Ansicht für Besucher steht neben webtrees. webtrees selbst bleibt unverändert und von jeder Seite aus erreichbar.'
            => 'The view for visitors sits alongside webtrees. webtrees itself remains unchanged and can be reached from every page.',
        'Startseite für Besucher: Wer nicht angemeldet ist und die Startseite von webtrees aufruft, kommt auf diese Ansicht. Angemeldete und alle anderen Adressen von webtrees sind nicht betroffen.'
            => 'Home page for visitors: anyone who is not signed in and opens the webtrees home page is taken to this view. Signed-in users and all other webtrees addresses are not affected.',
        'Speichern'              => 'Save',
        'Die Einstellungen wurden gespeichert.' => 'The settings have been saved.',
    ]];

    // Aktion => Datei der Seite
    private const array PAGES = [
        'Start'    => 'start',
        'Personen' => 'register',
        'Person'   => 'person',
        'Familie'  => 'familie',
        'Tafel'    => 'tafel',
        'Ort'      => 'hof',
        'Orte'     => 'orte',
        'Bilder'   => 'bilder',
        'Bild'     => 'bild',
        'Nachkommen' => 'nachkommen',
        'Quellen'  => 'quellen',
        'Quelle'   => 'quelle',
        'Suche'    => 'suche',
    ];

    /** Jeder Bereich hat sein Gegenstueck in webtrees; dessen Freigabe durch den Verwalter gilt auch hier. */
    private const array CORE_MODULES = [
        'Personen' => [IndividualListModule::class, ModuleListInterface::class],
        'Tafel'    => [PedigreeChartModule::class, ModuleChartInterface::class],
        'Ort'      => [PlaceHierarchyListModule::class, ModuleListInterface::class],
        'Orte'     => [PlaceHierarchyListModule::class, ModuleListInterface::class],
        'Bilder'   => [MediaListModule::class, ModuleListInterface::class],
        'Nachkommen' => [DescendancyChartModule::class, ModuleChartInterface::class],
        'Quellen'  => [SourceListModule::class, ModuleListInterface::class],
        'Suche'    => [SearchMenuModule::class, ModuleMenuInterface::class],
    ];

    private const array ASSETS = [
        'texte.js'                  => 'text/javascript; charset=utf-8',
        'leaflet.js'                => 'text/javascript; charset=utf-8',
        'd3-hierarchy.min.js'       => 'text/javascript; charset=utf-8',
        'leaflet.css'               => 'text/css; charset=utf-8',
        'images/layers.png'         => 'image/png',
        'images/layers-2x.png'      => 'image/png',
        'images/marker-icon.png'    => 'image/png',
        'images/marker-icon-2x.png' => 'image/png',
        'images/marker-shadow.png'  => 'image/png',
    ];

    public function title(): string
    {
        return 'family4webtrees';
    }

    public function description(): string
    {
        return $this->text('Eine zusätzliche Ansicht des Stammbaums für Besucher.');
    }

    /** Sprache der Oberflaeche: Deutsch, wenn webtrees fuer diesen Aufruf Deutsch gewaehlt hat, sonst Englisch. */
    private function language(): string
    {
        // Der Umschalter DE/EN der Kopfleiste gilt nur fuer diese Ansicht und nur fuer die Sitzung des Besuchers.
        $chosen = Session::get('f4w_sprache');

        if ($chosen === 'de' || $chosen === 'en') {
            return $chosen;
        }

        return str_starts_with(strtolower(I18N::languageTag()), 'de') ? 'de' : 'en';
    }

    /**
     * Zeigt webtrees diesem Besucher den entsprechenden Bereich (Modul eingeschaltet und fuer seine Stufe freigegeben)?
     * Start, Person, Familie, Quelle und Bild gehoeren zum Kern von webtrees und sind immer da.
     */
    private function allowed(string $action, Tree $tree): bool
    {
        if (!isset(self::CORE_MODULES[$action])) {
            return true;
        }

        [$class, $interface] = self::CORE_MODULES[$action];
        $module = Registry::container()->get(ModuleService::class)->findByInterface($class)->first();

        return $module !== null && $module->accessLevel($tree, $interface) >= Auth::accessLevel($tree);
    }

    /**
     * Adresse fuer Rueckfragen wie in der Fusszeile von webtrees: der Ansprechpartner des Stammbaums,
     * je nach dessen Einstellung per E-Mail, Kontaktformular (Besucher) oder interner Nachricht (Angemeldete).
     */
    private function contactUrl(Tree $tree, ServerRequestInterface $request): string|null
    {
        $contact = Registry::container()->get(UserService::class)->find((int) $tree->getPreference('CONTACT_USER_ID'));

        if (!$contact instanceof User) {
            return null;
        }

        if ($contact->getPreference(UserInterface::PREF_CONTACT_METHOD) === MessageService::CONTACT_METHOD_MAILTO) {
            return 'mailto:' . $contact->email();
        }

        return route(Auth::check() ? MessagePage::class : ContactPage::class, [
            'to'   => $contact->userName(),
            'tree' => $tree->name(),
            'url'  => (string) $request->getUri(),
        ]);
    }

    /**
     * Kartenkacheln wie in webtrees: die Vorgabe-Ebene des ersten eingeschalteten Kartenanbieters
     * (Verwaltung > Module > Kartenanbieter). Ohne Anbieter zeigt auch webtrees keine Karten.
     */
    private function mapLayer(): object|null
    {
        foreach (Registry::container()->get(ModuleService::class)->findByInterface(ModuleMapProviderInterface::class) as $provider) {
            $layers = $provider->leafletJsTileLayers();

            foreach ($layers as $layer) {
                if ($layer->default ?? false) {
                    return $layer;
                }
            }

            if ($layers !== []) {
                return $layers[0];
            }
        }

        return null;
    }

    /** Sprache der Daten (Datumsangaben, Bezeichnungen) - passend zur Oberflaeche; bei Englisch die Spielart von webtrees. */
    private function apiLanguage(): string
    {
        if ($this->language() === 'de') {
            return 'de';
        }

        return str_starts_with(strtolower(I18N::languageTag()), 'en') ? I18N::languageTag() : 'en-GB';
    }

    private function text(string $text, string ...$values): string
    {
        return sprintf(self::TEXTS[$this->language()][$text] ?? $text, ...$values);
    }

    public function customModuleAuthorName(): string
    {
        return 'Thomas Bugge';
    }

    public function customModuleSupportUrl(): string
    {
        return 'https://github.com/thobgg/family4webtrees';
    }

    public function customModuleVersion(): string
    {
        return '0.2.0';
    }

    public function boot(): void
    {
        View::registerNamespace($this->name(), $this->resourcesFolder() . 'views/');
    }

    public function resourcesFolder(): string
    {
        return __DIR__ . '/resources/';
    }

    /** Das Modul api4webtrees, wenn es eingeschaltet ist und die noetige Stufe hat. */
    private function apiReady(): bool
    {
        $api = Registry::container()->get(ModuleService::class)->findByName(self::API_MODULE);

        return $api !== null && defined($api::class . '::API_VERSION') && $api::API_VERSION >= self::API_LEVEL;
    }

    private function pageUrl(string $action, Tree $tree, array $parameters = []): string
    {
        return route('module', ['module' => $this->name(), 'action' => $action, 'tree' => $tree->name()] + $parameters);
    }

    public function getStartAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Start', $request);
    }

    public function getPersonenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Personen', $request);
    }

    public function getPersonAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Person', $request);
    }

    public function getFamilieAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Familie', $request);
    }

    public function getTafelAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Tafel', $request);
    }

    public function getOrtAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Ort', $request);
    }

    public function getOrteAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Orte', $request);
    }

    public function getBilderAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Bilder', $request);
    }

    public function getBildAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Bild', $request);
    }

    public function getNachkommenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Nachkommen', $request);
    }

    public function getQuellenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Quellen', $request);
    }

    public function getQuelleAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Quelle', $request);
    }

    public function getSucheAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Suche', $request);
    }

    public function getAssetAction(ServerRequestInterface $request): ResponseInterface
    {
        $file = Validator::queryParams($request)->string('datei', '');

        if (!isset(self::ASSETS[$file])) {
            return response('', 404);
        }

        $content = (string) file_get_contents($this->resourcesFolder() . 'assets/' . $file);

        if ($file === 'leaflet.css') {
            // Die Bilder liegen nicht neben der Datei, sondern hinter derselben Aktion.
            $content = preg_replace_callback('/url\((images\/[a-z0-9-]+\.png)\)/', fn (array $m): string => 'url("' . $this->assetUrl($m[1]) . '")', $content);
        }

        return response($content, 200, ['content-type' => self::ASSETS[$file], 'cache-control' => 'public, max-age=604800']);
    }

    private function assetUrl(string $file): string
    {
        // Die Adresse wechselt mit dem Inhalt der Datei; sonst zeigt der Browser eine Woche lang den alten Stand.
        $changed = (int) @filemtime($this->resourcesFolder() . 'assets/' . $file);

        return route('module', ['module' => $this->name(), 'action' => 'Asset', 'datei' => $file, 'v' => $this->customModuleVersion() . '-' . dechex($changed)]);
    }

    /**
     * Eine Seite ausliefern. Was Suchmaschinen und Link-Vorschauen brauchen (Titel, Beschreibung, Vorschaubild,
     * Ueberschrift), steht schon in der Antwort des Servers - nur fuer das, was der Besucher sehen darf.
     */
    private function page(string $action, ServerRequestInterface $request): ResponseInterface
    {
        $tree = Validator::attributes($request)->tree();
        $xref = Validator::queryParams($request)->string('xref', '');

        $wanted = Validator::queryParams($request)->string('sprache', '');

        if ($wanted === 'de' || $wanted === 'en') {
            Session::put('f4w_sprache', $wanted);
            $parameters = $request->getQueryParams();
            unset($parameters['sprache'], $parameters['route']);

            return redirect($this->pageUrl($action, $tree, $parameters), 302);
        }

        if (!$this->allowed($action, $tree)) {
            throw new HttpAccessDeniedException();
        }

        $html = (string) file_get_contents($this->resourcesFolder() . 'seiten/' . self::PAGES[$action] . '.html');

        // Bereiche, die webtrees diesem Besucher nicht zeigt, stehen auch hier nicht im Menue.
        foreach (self::PAGES as $name => $file) {
            if (!$this->allowed($name, $tree)) {
                $html = (string) preg_replace('/<a [^>]*href="' . $file . '\.html"[^>]*>[^<]*<\/a>/', '', $html);
            }
        }

        // Ohne Angabe beginnt die Seite mit einer Person bzw. einem Ort aus diesem Stammbaum - nichts ist fest eingetragen.
        if (($action === 'Person' || $action === 'Tafel' || $action === 'Nachkommen') && $xref === '') {
            $start = $this->startXref($tree);

            if ($start !== '') {
                return redirect($this->pageUrl($action, $tree, ['xref' => $start] + $request->getQueryParams()), 302);
            }
        }

        if ($action === 'Familie' && $xref === '') {
            return redirect($this->pageUrl('Start', $tree), 302);
        }

        // Eine Quelle oder ein Bild ohne Angabe gibt es nicht: zur Liste, wenn webtrees sie diesem Besucher zeigt.
        if (($action === 'Quelle' || $action === 'Bild') && $xref === '') {
            $list = $action === 'Quelle' ? 'Quellen' : 'Bilder';

            return redirect($this->pageUrl($this->allowed($list, $tree) ? $list : 'Start', $tree), 302);
        }

        if ($action === 'Ort' && Validator::queryParams($request)->string('name', '') === '') {
            return redirect($this->pageUrl('Orte', $tree), 302);
        }

        $title       = $tree->title();
        $description = '';
        $image       = '';
        $classic     = route(TreePage::class, ['tree' => $tree->name()]);

        if ($action === 'Person' || $action === 'Tafel' || $action === 'Nachkommen') {
            $individual = $xref === '' ? null : Registry::individualFactory()->make($xref, $tree);

            if ($individual !== null && $individual->canShow()) {
                $name        = $this->plain($individual->fullName());
                $life        = $this->plain($individual->lifespan());
                $named       = $name . ($life !== '' ? ' (' . $life . ')' : '');
                $title       = match ($action) {
                    'Tafel'      => $this->text('Ahnentafel von %s', $named),
                    'Nachkommen' => $this->text('Nachkommen von %s', $named),
                    default      => $named,
                } . ' – ' . $tree->title();
                $description = $name . ($life !== '' ? ', ' . $life : '') . '. ' . $tree->title() . '.';
                $media       = $individual->findHighlightedMediaFile();
                $image       = $media === null ? '' : $media->imageUrl(600, 600, 'contain');
                $classic     = $individual->url();
            }
        } elseif ($action === 'Familie') {
            $family = $xref === '' ? null : Registry::familyFactory()->make($xref, $tree);

            if ($family !== null && $family->canShow()) {
                $name        = $this->plain($family->fullName());
                $title       = $name . ' – ' . $tree->title();
                $description = $this->text('Familie %s', $name) . '. ' . $tree->title() . '.';
                $classic     = $family->url();
            }
        } elseif ($action === 'Quelle') {
            $source = Registry::sourceFactory()->make($xref, $tree);

            if ($source !== null && $source->canShow()) {
                $title   = $this->plain($source->fullName()) . ' – ' . $tree->title();
                $classic = $source->url();
            }
        } elseif ($action === 'Bild') {
            $media = Registry::mediaFactory()->make($xref, $tree);

            if ($media !== null && $media->canShow()) {
                $title   = $this->plain($media->fullName()) . ' – ' . $tree->title();
                $file    = $media->firstImageFile();
                $image   = $file === null ? '' : $file->imageUrl(600, 600, 'contain');
                $classic = $media->url();
            }
        } elseif ($action === 'Personen' || $action === 'Orte' || $action === 'Bilder' || $action === 'Quellen' || $action === 'Suche') {
            $title = $this->text($action) . ' – ' . $tree->title();
        }

        if ($description === '') {
            $description = $title . '.';
        }

        $pages = [];

        foreach (self::PAGES as $name => $file) {
            $pages[$file] = $this->allowed($name, $tree) ? $this->pageUrl($name, $tree) : null;
        }

        $config = [
            'baum'    => $tree->name(),
            'sprache' => $this->language(),
            'karte'   => $this->mapLayer(),
            'kontakt' => $this->contactUrl($tree, $request),
            'lokal'   => $this->language() === 'de' ? 'de-DE' : $this->apiLanguage(),
            'seiten'  => $pages,
            'apiBaum' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'tree' => 'BAUMX', 'lang' => $this->apiLanguage()]),
            'apiOhne' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'lang' => $this->apiLanguage()]),
        ];

        // Fuer Suchmaschinen bleibt die Seite von webtrees die massgebliche Adresse desselben Inhalts.
        $head = '<title>' . e($title) . '</title>' . "\n"
            . '<meta name="description" content="' . e($description) . '">' . "\n"
            . '<link rel="canonical" href="' . e($classic) . '">' . "\n"
            . '<meta property="og:title" content="' . e($title) . '">' . "\n"
            . '<meta property="og:description" content="' . e($description) . '">' . "\n"
            . ($image === '' ? '' : '<meta property="og:image" content="' . e($image) . '">' . "\n")
            . '<script>window.F4W = ' . json_encode($config, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . ';' . "\n"
            . file_get_contents($this->resourcesFolder() . 'bruecke.js') . '</script>';

        $separator = str_contains($classic, '?') ? '&' : '?';
        $footer    = '<p class="fuss">' . e($this->text('Daten und Verwaltung:')) . ' <a href="https://webtrees.net/">webtrees</a> · '
            . '<a href="' . e($classic . $separator . 'ansicht=kern') . '">' . e($this->text('Klassische Ansicht')) . '</a>'
            . (Auth::check() ? '' : ' · <a href="' . e(route(\Fisharebest\Webtrees\Http\RequestHandlers\LoginPage::class, ['tree' => $tree->name()])) . '">' . e($this->text('Anmelden')) . '</a>') . '</p>';

        $core = $this->apiReady()
            ? '<h1>' . e($title) . '</h1><p class="melde">' . e($this->text('Lädt …')) . '</p>'
            : '<p class="melde">' . e($this->text('Diese Ansicht braucht das Modul api4webtrees ab Stufe %s.', (string) self::API_LEVEL)) . '</p>';

        $html = preg_replace('/<title>.*?<\/title>/s', $head, $html, 1);
        $html = preg_replace('/<p class="fuss">.*?<\/p>/s', $footer, $html, 1);
        $html = str_replace('<p class="melde">Lädt …</p>', $core, $html);
        // Umschalter der Sprache in der Kopfleiste
        $parameters = $request->getQueryParams();
        unset($parameters['route']);
        $switch = '';

        foreach (['de' => 'DE', 'en' => 'EN'] as $code => $label) {
            $switch .= $code === $this->language()
                ? '<b class="sprache" aria-current="true">' . $label . '</b>'
                : '<a class="sprache" href="' . e($this->pageUrl($action, $tree, ['sprache' => $code] + $parameters)) . '" lang="' . $code . '" hreflang="' . $code . '">' . $label . '</a>';
        }

        $html = preg_replace('/<\/nav>/', '<span class="sprachwahl" style="display:inline-flex;gap:.5rem;margin-left:.6rem;padding-left:1rem;border-left:1px solid currentColor;font-size:.85rem;opacity:.8">' . $switch . '</span></nav>', $html, 1);
        $html = str_replace(
            ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'https://unpkg.com/d3-hierarchy@3.1.2/dist/d3-hierarchy.min.js', '<script src="texte.js">'],
            [e($this->assetUrl('leaflet.css')), e($this->assetUrl('leaflet.js')), e($this->assetUrl('d3-hierarchy.min.js')), '<script src="' . e($this->assetUrl('texte.js')) . '">'],
            $html
        );
        $html = str_replace('<html lang="de">', '<html lang="' . $this->language() . '">', $html);

        return response($html, 200, ['content-type' => 'text/html; charset=UTF-8']);
    }

    /** Die Standardperson des Stammbaums, sonst die erste Person der Namensliste - nur, wen der Besucher sehen darf. */
    private function startXref(Tree $tree): string
    {
        $root = Registry::individualFactory()->make($tree->getPreference('PEDIGREE_ROOT_ID'), $tree);

        if ($root !== null && $root->canShow()) {
            return $root->xref();
        }

        $xrefs = DB::table('name')
            ->where('n_file', '=', $tree->id())
            ->where('n_type', '<>', '_MARNM')
            ->where('n_num', '=', 0)
            ->orderBy('n_sort')
            ->limit(500)
            ->pluck('n_id');

        foreach ($xrefs as $xref) {
            $individual = Registry::individualFactory()->make((string) $xref, $tree);

            if ($individual !== null && $individual->canShow()) {
                return $individual->xref();
            }
        }

        return '';
    }

    private function plain(string $html): string
    {
        return trim(html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
    }

    /** Link in der Fusszeile von webtrees zur Ansicht fuer Besucher. */
    public function getFooter(ServerRequestInterface $request): string
    {
        $tree = Validator::attributes($request)->treeOptional();

        if ($tree === null || !$this->apiReady()) {
            return '';
        }

        return '<div class="wt-footer text-center py-2"><a href="' . e($this->pageUrl('Start', $tree)) . '">' . e($this->text('Ansicht für Besucher')) . '</a></div>';
    }

    /**
     * Einstellung "Startseite fuer Besucher" (ab Werk aus): nicht angemeldete Besucher kommen von der Startseite
     * von webtrees auf die Startseite dieses Moduls - vorlaeufig (302), nur wenn api4webtrees bereit ist, und nicht
     * mehr, sobald der Besucher in dieser Sitzung die klassische Ansicht gewaehlt hat.
     */
    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        if (Validator::queryParams($request)->string('ansicht', '') === 'kern') {
            Session::put('f4w_kern', true);
        }

        $route = $request->getAttribute('route');
        $name  = is_object($route) ? ($route->name ?? '') : '';

        if (
            ($name === HomePage::class || $name === TreePage::class)
            && $request->getMethod() === 'GET'
            && $this->getPreference('startseite', '0') === '1'
            && !Auth::check()
            && Session::get('f4w_kern') !== true
            && $this->apiReady()
        ) {
            $tree = $request->getAttribute('tree');

            if (!$tree instanceof Tree && $name === HomePage::class) {
                $trees = Registry::container()->get(TreeService::class)->all();
                $tree  = $trees->get(Site::getPreference('DEFAULT_GEDCOM')) ?? $trees->first();
            }

            if ($tree instanceof Tree) {
                return redirect($this->pageUrl('Start', $tree), 302);
            }
        }

        return $handler->handle($request);
    }

    public function getAdminAction(ServerRequestInterface $request): ResponseInterface
    {
        $this->layout = 'layouts/administration';

        return $this->viewResponse($this->name() . '::einstellungen', [
            'title'      => $this->title(),
            'startseite' => $this->getPreference('startseite', '0') === '1',
            'api_ready'  => $this->apiReady(),
            'api_level'  => self::API_LEVEL,
            't'          => fn (string $text, string ...$values): string => $this->text($text, ...$values),
            'trees'      => Registry::container()->get(TreeService::class)->all()->map(fn (Tree $tree): array => ['title' => $tree->title(), 'url' => $this->pageUrl('Start', $tree)])->values()->all(),
        ]);
    }

    public function postAdminAction(ServerRequestInterface $request): ResponseInterface
    {
        $this->setPreference('startseite', Validator::parsedBody($request)->string('startseite', '0') === '1' ? '1' : '0');
        FlashMessages::addMessage($this->text('Die Einstellungen wurden gespeichert.'), 'success');

        return redirect($this->getConfigLink());
    }
}
