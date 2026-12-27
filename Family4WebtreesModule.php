<?php

declare(strict_types=1);

namespace Thobgg\Family4Webtrees;

use Fisharebest\Webtrees\Auth;
use Fisharebest\Webtrees\DB;
use Fisharebest\Webtrees\FlashMessages;
use Fisharebest\Webtrees\Http\RequestHandlers\ControlPanel;
use Fisharebest\Webtrees\Http\RequestHandlers\HomePage;
use Fisharebest\Webtrees\Http\RequestHandlers\ManageTrees;
use Fisharebest\Webtrees\Http\RequestHandlers\LoginAction;
use Fisharebest\Webtrees\Http\RequestHandlers\LoginPage;
use Fisharebest\Webtrees\Http\RequestHandlers\PendingChanges;
use Fisharebest\Webtrees\Http\RequestHandlers\MergeRecordsPage;
use Fisharebest\Webtrees\Http\RequestHandlers\UserPage;
use Fisharebest\Webtrees\Http\RequestHandlers\AccountEdit;
use Fisharebest\Webtrees\Http\RequestHandlers\Logout;
use Fisharebest\Webtrees\Http\RequestHandlers\PasswordRequestPage;
use Fisharebest\Webtrees\Http\RequestHandlers\RegisterPage;
use Fisharebest\Webtrees\Http\RequestHandlers\TreePage;
use Fisharebest\Webtrees\I18N;
use Fisharebest\Webtrees\Module\AbstractModule;
use Fisharebest\Webtrees\Module\ModuleConfigInterface;
use Fisharebest\Webtrees\Module\ModuleConfigTrait;
use Fisharebest\Webtrees\Module\ModuleCustomInterface;
use Fisharebest\Webtrees\Module\ModuleCustomTrait;
use Fisharebest\Webtrees\Module\ModuleFooterInterface;
use Fisharebest\Webtrees\Module\DescendancyChartModule;
use Fisharebest\Webtrees\Module\BranchesListModule;
use Fisharebest\Webtrees\Module\FamilyListModule;
use Fisharebest\Webtrees\Module\FanChartModule;
use Fisharebest\Webtrees\Module\FamilyBookChartModule;
use Fisharebest\Webtrees\Module\HourglassChartModule;
use Fisharebest\Webtrees\Module\InteractiveTreeModule;
use Fisharebest\Webtrees\Module\IndividualListModule;
use Fisharebest\Webtrees\Module\LifespansChartModule;
use Fisharebest\Webtrees\Module\TimelineChartModule;
use Fisharebest\Webtrees\Module\MediaListModule;
use Fisharebest\Webtrees\Module\ModuleChartInterface;
use Fisharebest\Webtrees\Module\ModuleListInterface;
use Fisharebest\Webtrees\Menu;
use Fisharebest\Webtrees\Module\ModuleMenuInterface;
use Fisharebest\Webtrees\Module\ModuleMenuTrait;
use Fisharebest\Webtrees\Module\RepositoryListModule;
use Fisharebest\Webtrees\Module\CalendarMenuModule;
use Fisharebest\Webtrees\Module\SearchMenuModule;
use Fisharebest\Webtrees\Module\StatisticsChartModule;
use Fisharebest\Webtrees\Module\SubmitterListModule;
use Fisharebest\Webtrees\Module\SourceListModule;
use Fisharebest\Webtrees\Module\NoteListModule;
use Fisharebest\Webtrees\Module\PedigreeChartModule;
use Fisharebest\Webtrees\Module\PedigreeMapModule;
use Fisharebest\Webtrees\Module\RelationshipsChartModule;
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

use function csrf_field;
use function csrf_token;
use function e;
use function redirect;
use function response;
use function route;

/**
 * Eine moderne Oberflaeche fuer webtrees, derzeit nur Lesen. Das Modul liefert die Seiten aus (Kopf mit Titel, Beschreibung und
 * Vorschaubild vom Server); die Daten holt der Browser ueber das Modul api4webtrees, mit den Rechten des Besuchers oder des angemeldeten Mitglieds.
 * webtrees selbst bleibt unveraendert und von jeder Seite aus erreichbar.
 */
class Family4WebtreesModule extends AbstractModule implements ModuleCustomInterface, ModuleConfigInterface, ModuleFooterInterface, ModuleMenuInterface, MiddlewareInterface
{
    use ModuleCustomTrait;
    use ModuleMenuTrait;
    use ModuleConfigTrait;
    use ModuleFooterTrait;

    private const string API_MODULE = '_api4webtrees_';
    private const int    API_LEVEL  = 53;

    // Texte des Servers: Schluessel ist der deutsche Text, %s ein Platzhalter. Die Texte der Seiten stehen in texte.js.
    private const array TEXTS = ['en' => [
        'Eine moderne Oberfläche für webtrees, derzeit nur Lesen.' => 'A modern interface for webtrees, currently read-only.',
        'Ahnentafel von %s'      => 'Ancestor chart of %s',
        'Nachkommen von %s'      => 'Descendants of %s',
        'Vorfahren und Nachkommen von %s' => 'Ancestors and descendants of %s',
        'Familienbuch von %s' => 'Family book of %s',
        'Interaktiver Baum von %s' => 'Interactive tree of %s',
        'Beziehungen von %s'     => 'Relationships of %s',
        'Vorfahrenfächer von %s' => 'Ancestor fan chart of %s',
        'Karte der Vorfahren von %s' => 'Map of the ancestors of %s',
        'Beziehung zwischen %s und %s' => 'Relationship between %s and %s',
        'Quellen'                => 'Sources',
        'Archive'                => 'Repositories',
        'Archiv'                 => 'Repository',
        'Familien'               => 'Families',
        'Notizen'                => 'Notes',
        'Kalender'               => 'Calendar',
        'Statistik'              => 'Statistics',
        'Berichte'               => 'Reports',
        'Zweige'                 => 'Branches',
        'Einsender'              => 'Submitters',
        'Geschichten'            => 'Stories',
        'Häufige Fragen'         => 'Frequently asked questions',
        'Offene Änderungen'      => 'Pending changes',
        'Meine Seite'            => 'My page',
        'Zusammenführen'         => 'Merge',
        'Lebensspannen'          => 'Lifespans',
        'Zeitstrahl'             => 'Timeline of events',
        'Suche'                  => 'Search',
        'Familie %s'             => 'The family of %s',
        'Personen'               => 'People',
        'Orte'                   => 'Places',
        'Bilder'                 => 'Pictures',
        'Daten und Verwaltung:'  => 'Data and administration:',
        'Klassische Ansicht'     => 'Classic view',
        'Anmelden'               => 'Sign in',
        'Abmelden'               => 'Sign out',
        'Lädt …'                 => 'Loading …',
        'Diese Ansicht braucht das Modul api4webtrees ab Stufe %s.' => 'This view needs the api4webtrees module, level %s or higher.',
        'Bitte installieren und einschalten.' => 'Please install and enable it.',
        'Moderne Ansicht'        => 'Modern view',
        'Stammbaum wechseln'     => 'Change family tree',
        'Verwaltung'             => 'Control panel',
        'Diese Ansicht steht neben webtrees. webtrees selbst bleibt unverändert und von jeder Seite aus erreichbar.'
            => 'This view sits alongside webtrees. webtrees itself remains unchanged and can be reached from every page.',
        'Startseite' => 'Start page',
        'Aus: Die Startseite von webtrees bleibt, wie sie ist.' => 'Off: the start page of webtrees stays as it is.',
        'Nur Besucher: Wer nicht angemeldet ist und die Startseite von webtrees aufruft, kommt auf diese Ansicht.' => 'Visitors only: who is not signed in and opens the start page of webtrees gets this view.',
        'Alle: Auch Angemeldete kommen von der Startseite, der Seite eines Stammbaums und „Meine Seite“ von webtrees auf diese Ansicht – also auch nach dem Anmelden.' => 'Everyone: signed-in users, too, get this view from the start page, the page of a family tree and “My page” of webtrees – so also after signing in.',
        'Wer „Klassische Ansicht“ wählt, bleibt für die Sitzung in webtrees. Die Verwaltung und alle anderen Adressen von webtrees sind nicht betroffen.' => 'Who chooses “Classic view” stays in webtrees for the session. The control panel and all other addresses of webtrees are not affected.',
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
        'Sanduhr'  => 'sanduhr',
        'Familienbuch' => 'familienbuch',
        'Interaktiv' => 'interaktiv',
        'Beziehung' => 'beziehung',
        'Faecher'  => 'faecher',
        'Ahnenkarte' => 'ahnenkarte',
        'Quellen'  => 'quellen',
        'Quelle'   => 'quelle',
        'Suche'    => 'suche',
        'Anmelden' => 'anmelden',
        'Archive'  => 'archive',
        'Archiv'   => 'archiv',
        'Familien' => 'familien',
        'Notizen'  => 'notizen',
        'Kalender' => 'kalender',
        'Statistik' => 'statistik',
        'Berichte'  => 'berichte',
        'Zweige'    => 'zweige',
        'Einsender' => 'einsender',
        'Geschichten' => 'geschichten',
        'Faq' => 'faq',
        'Aenderungen' => 'aenderungen',
        'Meine'    => 'meine',
        'Zusammenfuehren' => 'zusammen',
        'Notiz'    => 'notiz',
        'Lebensspannen' => 'lebensspannen',
        'Zeitstrahl' => 'zeitstrahl',
    ];

    /** Jeder Bereich hat sein Gegenstueck in webtrees; dessen Freigabe durch den Verwalter gilt auch hier. */
    private const array CORE_MODULES = [
        'Personen' => [IndividualListModule::class, ModuleListInterface::class],
        'Tafel'    => [PedigreeChartModule::class, ModuleChartInterface::class],
        'Ort'      => [PlaceHierarchyListModule::class, ModuleListInterface::class],
        'Orte'     => [PlaceHierarchyListModule::class, ModuleListInterface::class],
        'Bilder'   => [MediaListModule::class, ModuleListInterface::class],
        'Nachkommen' => [DescendancyChartModule::class, ModuleChartInterface::class],
        'Sanduhr'  => [HourglassChartModule::class, ModuleChartInterface::class],
        'Familienbuch' => [FamilyBookChartModule::class, ModuleChartInterface::class],
        'Interaktiv' => [InteractiveTreeModule::class, ModuleChartInterface::class],
        'Beziehung' => [RelationshipsChartModule::class, ModuleChartInterface::class],
        'Faecher'  => [FanChartModule::class, ModuleChartInterface::class],
        'Ahnenkarte' => [PedigreeMapModule::class, ModuleChartInterface::class],
        'Quellen'  => [SourceListModule::class, ModuleListInterface::class],
        'Suche'    => [SearchMenuModule::class, ModuleMenuInterface::class],
        'Archive'  => [RepositoryListModule::class, ModuleListInterface::class],
        'Familien' => [FamilyListModule::class, ModuleListInterface::class],
        'Notizen'  => [NoteListModule::class, ModuleListInterface::class],
        'Kalender' => [CalendarMenuModule::class, ModuleMenuInterface::class],
        'Statistik' => [StatisticsChartModule::class, ModuleChartInterface::class],
        'Zweige'    => [BranchesListModule::class, ModuleListInterface::class],
        'Einsender' => [SubmitterListModule::class, ModuleListInterface::class],
        'Lebensspannen' => [LifespansChartModule::class, ModuleChartInterface::class],
        'Zeitstrahl' => [TimelineChartModule::class, ModuleChartInterface::class],
    ];

    private const array ASSETS = [
        'texte.js'                  => 'text/javascript; charset=utf-8',
        'bearbeiten.js'             => 'text/javascript; charset=utf-8',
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
        return $this->text('Eine moderne Oberfläche für webtrees, derzeit nur Lesen.');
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
        // Vorgemerkte Aenderungen pruefen darf, wer in webtrees Moderator dieses Baums ist.
        if ($action === 'Aenderungen') {
            return Auth::isModerator($tree);
        }

        // Meine Seite gibt es fuer Angemeldete, Zusammenfuehren wie in webtrees nur fuer Verwalter des Baums.
        if ($action === 'Meine') {
            return Auth::check();
        }

        if ($action === 'Zusammenfuehren') {
            return Auth::isManager($tree);
        }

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

    /** Titel der Beziehungsseite: mit der zweiten Person, wenn der Besucher sie sehen darf. */
    private function relationshipTitle(ServerRequestInterface $request, Tree $tree, string $name, string $named): string
    {
        $xref2  = Validator::queryParams($request)->string('xref2', '');
        $second = preg_match('/^[A-Za-z0-9:_.-]{1,20}$/', $xref2) === 1 ? Registry::individualFactory()->make($xref2, $tree) : null;

        if ($second !== null && $second->canShow()) {
            return $this->text('Beziehung zwischen %s und %s', $name, $this->plain($second->fullName()));
        }

        return $this->text('Beziehungen von %s', $named);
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
        return '0.12.1';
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

    /**
     * Ob api4webtrees diesen Baum freigibt (dessen Einstellung "app_trees": "*" oder eine Liste von Baumnamen).
     * Ein nicht freigegebener Baum liefert in dieser Ansicht keine Daten und wird darum nirgends angeboten.
     */
    private function apiTree(Tree $tree): bool
    {
        $api = Registry::container()->get(ModuleService::class)->findByName(self::API_MODULE);

        if ($api === null) {
            return false;
        }

        $setting = $api->getPreference('app_trees', '*');

        return $setting === '*' || in_array($tree->name(), explode(',', $setting), true);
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

    public function getSanduhrAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Sanduhr', $request);
    }

    public function getFamilienbuchAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Familienbuch', $request);
    }

    public function getInteraktivAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Interaktiv', $request);
    }

    public function getBeziehungAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Beziehung', $request);
    }

    public function getFaecherAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Faecher', $request);
    }

    public function getQuellenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Quellen', $request);
    }

    public function getQuelleAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Quelle', $request);
    }

    public function getArchiveAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Archive', $request);
    }

    public function getLebensspannenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Lebensspannen', $request);
    }

    public function getZeitstrahlAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Zeitstrahl', $request);
    }

    public function getArchivAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Archiv', $request);
    }

    public function getFamilienAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Familien', $request);
    }

    public function getNotizenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Notizen', $request);
    }

    public function getKalenderAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Kalender', $request);
    }

    public function getGeschichtenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Geschichten', $request);
    }

    public function getFaqAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Faq', $request);
    }

    public function getAenderungenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Aenderungen', $request);
    }

    public function getMeineAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Meine', $request);
    }

    public function getZusammenfuehrenAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Zusammenfuehren', $request);
    }

    public function getEinsenderAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Einsender', $request);
    }

    public function getAhnenkarteAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Ahnenkarte', $request);
    }

    public function getZweigeAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Zweige', $request);
    }

    public function getBerichteAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Berichte', $request);
    }

    public function getStatistikAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Statistik', $request);
    }

    public function getNotizAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Notiz', $request);
    }

    public function getSucheAction(ServerRequestInterface $request): ResponseInterface
    {
        return $this->page('Suche', $request);
    }

    /** Anmeldeseite. Wer schon angemeldet ist, kommt gleich dorthin, wo er hinwollte. */
    public function getAnmeldenAction(ServerRequestInterface $request): ResponseInterface
    {
        if (!$request->getAttribute('tree') instanceof Tree) {
            return $this->loginWithoutTree($request);
        }

        if (Auth::check()) {
            return redirect($this->returnUrl($request, Validator::queryParams($request)));
        }

        return $this->page('Anmelden', $request);
    }

    /**
     * Anmelden: Die Pruefung (Passwort, bestaetigte E-Mail, Freigabe durch den Verwalter, Protokoll) macht webtrees
     * selbst. Nur wer danach nicht angemeldet ist, kommt statt auf die Anmeldeseite von webtrees zurueck auf diese;
     * die Meldung von webtrees wartet in der Sitzung und wird dort gezeigt.
     */
    public function postAnmeldenAction(ServerRequestInterface $request): ResponseInterface
    {
        $tree     = Validator::attributes($request)->treeOptional();
        $response = Registry::container()->get(LoginAction::class)->handle($request);

        if (Auth::check()) {
            return $response;
        }

        if (!$tree instanceof Tree) {
            return redirect(route('module', ['module' => $this->name(), 'action' => 'Anmelden',
                'username' => Validator::parsedBody($request)->string('username', ''),
                'url'      => Validator::parsedBody($request)->isLocalUrl()->string('url', route(HomePage::class)),
            ]), 302);
        }

        return redirect($this->pageUrl('Anmelden', $tree, [
            'username' => Validator::parsedBody($request)->string('username', ''),
            'url'      => $this->returnUrl($request, Validator::parsedBody($request)),
        ]), 302);
    }

    /**
     * Anmeldeseite ohne Baum: fuer Websites, deren Baeume alle eine Anmeldung verlangen - webtrees zeigt dem Besucher
     * dann keinen Baum, zu dem die Seite gehoeren koennte. Kein Menue, kein Baumtitel; danach geht es zur Startseite
     * von webtrees, die je nach Einstellung in diese Ansicht fuehrt.
     */
    private function loginWithoutTree(ServerRequestInterface $request): ResponseInterface
    {
        $query = Validator::queryParams($request);
        // Eigene Pruefung fuer die Adresse: isLocalUrl() gilt sonst auch fuer alles, was danach gelesen wird.
        $url   = Validator::queryParams($request)->isLocalUrl()->string('url', route(HomePage::class));
        $self  = fn (array $parameters = []): string => route('module', ['module' => $this->name(), 'action' => 'Anmelden'] + $parameters);

        if (Auth::check()) {
            return redirect($url);
        }

        $wanted = $query->string('sprache', '');

        if ($wanted === 'de' || $wanted === 'en') {
            Session::put('f4w_sprache', $wanted);

            return redirect($self(['url' => $url]), 302);
        }

        $pages = [];

        foreach (self::PAGES as $file) {
            $pages[$file] = null;
        }

        $classic = route(LoginPage::class, ['url' => $url]);
        $title   = $this->text('Anmelden');
        $config  = [
            'baum'    => '',
            'sprache' => $this->language(),
            'karte'   => null,
            'kontakt' => null,
            'lokal'   => $this->language() === 'de' ? 'de-DE' : $this->apiLanguage(),
            'seiten'  => $pages,
            'klassisch' => $classic,
            'meinKonto' => null,
            'apiBaum' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'tree' => 'BAUMX', 'lang' => $this->apiLanguage()]),
            'apiOhne' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'lang' => $this->apiLanguage()]),
            'anmelden' => [
                'aktion'       => $self(),
                'csrf'         => csrf_token(),
                'url'          => $url,
                'name'         => $query->string('username', ''),
                'meldungen'    => array_map(fn (object $message): string => $this->plain($message->text), FlashMessages::getMessages()),
                'passwort'     => route(PasswordRequestPage::class),
                'registrieren' => Site::getPreference('USE_REGISTRATION_MODULE') === '1' ? route(RegisterPage::class) : null,
            ],
        ];

        $head = '<title>' . e($title) . '</title>' . "\n"
            . '<meta name="robots" content="noindex">' . "\n"
            . '<script>window.F4W = ' . json_encode($config, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . ';' . "\n"
            . file_get_contents($this->resourcesFolder() . 'bruecke.js') . '</script>';

        $switch = '';

        foreach (['de' => 'DE', 'en' => 'EN'] as $code => $label) {
            $switch .= $code === $this->language()
                ? '<b class="sprache" aria-current="true">' . $label . '</b>'
                : '<a class="sprache" href="' . e($self(['sprache' => $code, 'url' => $url])) . '" lang="' . $code . '" hreflang="' . $code . '">' . $label . '</a>';
        }

        $html = (string) file_get_contents($this->resourcesFolder() . 'seiten/' . self::PAGES['Anmelden'] . '.html');
        $html = preg_replace('/<title>.*?<\/title>/s', $head, $html, 1);
        $html = preg_replace('/<p class="fuss">.*?<\/p>/s', '<p class="fuss">' . e($this->text('Daten und Verwaltung:')) . ' <a href="https://webtrees.net/">webtrees</a> · '
            . '<a href="' . e($classic . (str_contains($classic, '?') ? '&' : '?') . 'ansicht=kern') . '">' . e($this->text('Klassische Ansicht')) . '</a></p>', $html, 1);
        $html = preg_replace('/(<a class="marke"[^>]*>).*?<\/a>/s', '$1webtrees</a>', $html, 1);
        $html = preg_replace('/<nav([^>]*)>.*?<\/nav>/s', '<nav$1><span class="sprachwahl" style="display:inline-flex;gap:.5rem;font-size:.85rem;opacity:.8">' . $switch . '</span></nav>', $html, 1);
        $html = str_replace('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', e($this->assetUrl('leaflet.css')), $html);
        $html = str_replace('<script src="texte.js">', '<script src="' . e($this->assetUrl('texte.js')) . '">', $html);
        $html = str_replace('<html lang="de">', '<html lang="' . $this->language() . '">', $html);

        return response($html, 200, ['content-type' => 'text/html; charset=UTF-8']);
    }

    /** Abmelden wie in webtrees, danach aber auf die Startseite dieser Ansicht. */
    public function postAbmeldenAction(ServerRequestInterface $request): ResponseInterface
    {
        $tree = Validator::attributes($request)->tree();
        Registry::container()->get(Logout::class)->handle($request);
        // Den Hinweis "Sie haben sich abgemeldet" zeigt nur webtrees an; er soll nicht bis zur naechsten Seite dort liegen bleiben.
        FlashMessages::getMessages();

        return redirect($this->pageUrl('Start', $tree), 302);
    }

    /** Wohin nach dem Anmelden: die mitgegebene Adresse, wenn sie zu dieser Website gehoert, sonst die Startseite. */
    private function returnUrl(ServerRequestInterface $request, Validator $values): string
    {
        return $values->isLocalUrl()->string('url', $this->pageUrl('Start', Validator::attributes($request)->tree()));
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

        // Meine Seite ohne Anmeldung: erst anmelden, dann zurueck hierher.
        if ($action === 'Meine' && !Auth::check()) {
            return redirect($this->pageUrl('Anmelden', $tree, ['url' => $this->pageUrl('Meine', $tree)]), 302);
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
        if (($action === 'Person' || $action === 'Tafel' || $action === 'Nachkommen' || $action === 'Sanduhr' || $action === 'Familienbuch' || $action === 'Interaktiv' || $action === 'Beziehung' || $action === 'Faecher' || $action === 'Ahnenkarte') && $xref === '') {
            $start = $this->startXref($tree);

            if ($start !== '') {
                return redirect($this->pageUrl($action, $tree, ['xref' => $start] + $request->getQueryParams()), 302);
            }
        }

        // Lebensspannen und Zeitstrahl zeigen mehrere Personen (xrefs); ohne Angabe beginnen auch sie mit der Startperson.
        if (($action === 'Lebensspannen' || $action === 'Zeitstrahl') && $xref === '' && Validator::queryParams($request)->string('xrefs', '') === '') {
            $start = $this->startXref($tree);

            if ($start !== '') {
                return redirect($this->pageUrl($action, $tree, ['xrefs' => $start]), 302);
            }
        }

        if ($action === 'Familie' && $xref === '') {
            return redirect($this->pageUrl('Start', $tree), 302);
        }

        // Eine Quelle oder ein Bild ohne Angabe gibt es nicht: zur Liste, wenn webtrees sie diesem Besucher zeigt.
        if (($action === 'Quelle' || $action === 'Bild' || $action === 'Archiv' || $action === 'Notiz') && $xref === '') {
            $list = ['Quelle' => 'Quellen', 'Bild' => 'Bilder', 'Archiv' => 'Archive', 'Notiz' => 'Notizen'][$action];

            return redirect($this->pageUrl($this->allowed($list, $tree) ? $list : 'Start', $tree), 302);
        }

        if ($action === 'Ort' && Validator::queryParams($request)->string('name', '') === '') {
            return redirect($this->pageUrl('Orte', $tree), 302);
        }

        $title       = $tree->title();
        $description = '';
        $image       = '';
        $classic     = route(TreePage::class, ['tree' => $tree->name()]);

        if ($action === 'Person' || $action === 'Tafel' || $action === 'Nachkommen' || $action === 'Sanduhr' || $action === 'Familienbuch' || $action === 'Interaktiv' || $action === 'Beziehung' || $action === 'Faecher' || $action === 'Ahnenkarte') {
            $individual = $xref === '' ? null : Registry::individualFactory()->make($xref, $tree);

            if ($individual !== null && $individual->canShow()) {
                $name        = $this->plain($individual->fullName());
                $life        = $this->plain($individual->lifespan());
                $named       = $name . ($life !== '' ? ' (' . $life . ')' : '');
                $title       = match ($action) {
                    'Tafel'      => $this->text('Ahnentafel von %s', $named),
                    'Nachkommen' => $this->text('Nachkommen von %s', $named),
                    'Sanduhr'    => $this->text('Vorfahren und Nachkommen von %s', $named),
                    'Familienbuch' => $this->text('Familienbuch von %s', $named),
                    'Interaktiv' => $this->text('Interaktiver Baum von %s', $named),
                    'Beziehung'  => $this->relationshipTitle($request, $tree, $name, $named),
                    'Faecher'    => $this->text('Vorfahrenfächer von %s', $named),
                    'Ahnenkarte' => $this->text('Karte der Vorfahren von %s', $named),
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
        } elseif ($action === 'Notiz') {
            $note = Registry::noteFactory()->make($xref, $tree);

            if ($note !== null && $note->canShow()) {
                $title   = $this->plain($note->fullName()) . ' – ' . $tree->title();
                $classic = $note->url();
            }
        } elseif ($action === 'Archiv') {
            $repository = Registry::repositoryFactory()->make($xref, $tree);

            if ($repository !== null && $repository->canShow()) {
                $title   = $this->plain($repository->fullName()) . ' – ' . $tree->title();
                $classic = $repository->url();
            }
        } elseif ($action === 'Bild') {
            $media = Registry::mediaFactory()->make($xref, $tree);

            if ($media !== null && $media->canShow()) {
                $title   = $this->plain($media->fullName()) . ' – ' . $tree->title();
                $file    = $media->firstImageFile();
                $image   = $file === null ? '' : $file->imageUrl(600, 600, 'contain');
                $classic = $media->url();
            }
        } elseif ($action === 'Anmelden') {
            $title   = $this->text('Anmelden') . ' – ' . $tree->title();
            $classic = route(LoginPage::class, ['tree' => $tree->name()]);
        } elseif ($action === 'Aenderungen') {
            $title   = $this->text('Offene Änderungen') . ' – ' . $tree->title();
            $classic = route(PendingChanges::class, ['tree' => $tree->name()]);
        } elseif ($action === 'Meine') {
            $title   = $this->text('Meine Seite') . ' – ' . $tree->title();
            $classic = route(UserPage::class, ['tree' => $tree->name()]);
        } elseif ($action === 'Zusammenfuehren') {
            $title   = $this->text('Zusammenführen') . ' – ' . $tree->title();
            $classic = route(MergeRecordsPage::class, ['tree' => $tree->name()]);
        } elseif ($action === 'Personen' || $action === 'Orte' || $action === 'Bilder' || $action === 'Quellen' || $action === 'Archive' || $action === 'Familien' || $action === 'Notizen' || $action === 'Kalender' || $action === 'Statistik' || $action === 'Berichte' || $action === 'Zweige' || $action === 'Einsender' || $action === 'Geschichten' || $action === 'Faq' || $action === 'Lebensspannen' || $action === 'Zeitstrahl' || $action === 'Suche') {
            $title = $this->text($action === 'Faq' ? 'Häufige Fragen' : $action) . ' – ' . $tree->title();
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
            'klassisch' => $classic,
            'meinKonto' => $action === 'Meine' ? route(AccountEdit::class, ['tree' => $tree->name()]) : null,
            'apiBaum' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'tree' => 'BAUMX', 'lang' => $this->apiLanguage()]),
            'apiOhne' => route('module', ['module' => self::API_MODULE, 'action' => 'AKTIONX', 'lang' => $this->apiLanguage()]),
        ];

        if ($action === 'Anmelden') {
            $config['anmelden'] = [
                'aktion'       => $this->pageUrl('Anmelden', $tree),
                'csrf'         => csrf_token(),
                'url'          => $this->returnUrl($request, Validator::queryParams($request)),
                'name'         => Validator::queryParams($request)->string('username', ''),
                'meldungen'    => array_map(fn (object $message): string => $this->plain($message->text), FlashMessages::getMessages()),
                'passwort'     => route(PasswordRequestPage::class, ['tree' => $tree->name()]),
                'registrieren' => Site::getPreference('USE_REGISTRATION_MODULE') === '1' ? route(RegisterPage::class, ['tree' => $tree->name()]) : null,
            ];
        }

        // Fuer Suchmaschinen bleibt die Seite von webtrees die massgebliche Adresse desselben Inhalts.
        $head = '<title>' . e($title) . '</title>' . "\n"
            . '<meta name="description" content="' . e($description) . '">' . "\n"
            . '<link rel="canonical" href="' . e($classic) . '">' . "\n"
            . ($action === 'Anmelden' ? '<meta name="robots" content="noindex">' . "\n" : '')
            . '<meta property="og:title" content="' . e($title) . '">' . "\n"
            . '<meta property="og:description" content="' . e($description) . '">' . "\n"
            . ($image === '' ? '' : '<meta property="og:image" content="' . e($image) . '">' . "\n")
            . '<script>window.F4W = ' . json_encode($config, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) . ';' . "\n"
            . file_get_contents($this->resourcesFolder() . 'bruecke.js') . '</script>';

        $separator = str_contains($classic, '?') ? '&' : '?';
        $footer    = '<p class="fuss">' . e($this->text('Daten und Verwaltung:')) . ' <a href="https://webtrees.net/">webtrees</a> · '
            . '<a href="' . e($classic . $separator . 'ansicht=kern') . '">' . e($this->text('Klassische Ansicht')) . '</a>'
            . '</p>';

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

        // Anmelden bzw. Name und Abmelden, ebenfalls in der Kopfleiste. Nach dem Anmelden geht es zurueck auf diese Seite.
        // Baumwahl am Titel, sobald webtrees diesem Benutzer mehr als einen Baum zeigt.
        $others = $this->visibleTrees();

        if (count($others) > 1) {
            $list = '';

            foreach ($others as $other) {
                $list .= $other->name() === $tree->name()
                    ? '<li><b aria-current="true">' . e($other->title()) . '</b></li>'
                    : '<li><a href="' . e($this->pageUrl('Start', $other)) . '">' . e($other->title()) . '</a></li>';
            }

            $css = '.baumwahl{position:relative;margin-left:-1rem;font-size:.95rem}'
                . '.baumwahl summary{list-style:none;cursor:pointer;padding:.15rem .55rem;border:1px solid var(--linie);border-radius:999px;color:var(--text2);white-space:nowrap}'
                . '.baumwahl summary::-webkit-details-marker{display:none}'
                . '.baumwahl summary:hover,.baumwahl[open] summary{border-color:var(--akzent);color:var(--akzent)}'
                . '.baumwahl ul{position:absolute;z-index:1200;left:0;top:calc(100% + .4rem);margin:0;padding:.4rem 0;list-style:none;min-width:14rem;max-width:min(24rem,90vw);max-height:70vh;overflow:auto;background:var(--karte);border:1px solid var(--linie);border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.18)}'
                . '.baumwahl li>*{display:block;padding:.4rem 1rem;color:var(--text);overflow-wrap:anywhere}'
                . '.baumwahl li a:hover{background:var(--akzent-hell);text-decoration:none}';
            $html = preg_replace('/(<a class="marke"[^>]*>.*?<\/a>)/s', '$1<details class="baumwahl"><summary>' . e($this->text('Stammbaum wechseln')) . ' ▾</summary><ul>' . $list . '</ul></details>', $html, 1);
            $html = preg_replace('/<\/head>/', '<style>' . $css . '</style></head>', $html, 1);
            // Die Liste schliesst beim Klick daneben und mit Escape.
            $html = preg_replace('/<\/body>/', '<script>(() => { const d = document.querySelector(".baumwahl"); if (!d) return;'
                . ' document.addEventListener("click", e => { if (d.open && !d.contains(e.target)) d.open = false; });'
                . ' document.addEventListener("keydown", e => { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } }); })();</script></body>', $html, 1);
        }

        // Verwaltung von webtrees: fuer Verwalter der Website das Kontrollzentrum, fuer Verwalter des Baums dessen Verwaltung.
        $admin = Auth::isAdmin() ? route(ControlPanel::class) : (Auth::isManager($tree) ? route(ManageTrees::class, ['tree' => $tree->name()]) : '');

        if (Auth::check()) {
            $account = ($admin === '' ? '' : '<a href="' . e($admin) . '">' . e($this->text('Verwaltung')) . '</a>')
                . '<a href="' . e($this->pageUrl('Meine', $tree)) . '" title="' . e($this->text('Meine Seite')) . '">' . e(Auth::user()->realName()) . '</a>'
                . '<form method="post" action="' . e($this->pageUrl('Abmelden', $tree)) . '" style="display:inline;margin:0">' . csrf_field()
                . '<button type="submit" style="font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline">' . e($this->text('Abmelden')) . '</button></form>';
        } elseif ($action === 'Anmelden') {
            $account = '';
        } else {
            $account = '<a href="' . e($this->pageUrl('Anmelden', $tree, ['url' => (string) $request->getUri()])) . '">' . e($this->text('Anmelden')) . '</a>';
        }

        $extra = 'display:inline-flex;gap:.5rem;margin-left:.6rem;padding-left:1rem;border-left:1px solid currentColor;font-size:.85rem;opacity:.8';
        $html  = preg_replace('/<\/nav>/', '<span class="sprachwahl" style="' . $extra . '">' . $switch . '</span>'
            . ($account === '' ? '' : '<span class="konto" style="' . $extra . ';align-items:baseline">' . $account . '</span>') . '</nav>', $html, 1);
        $html = str_replace(
            ['https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'https://unpkg.com/d3-hierarchy@3.1.2/dist/d3-hierarchy.min.js', '<script src="texte.js">', '<script src="bearbeiten.js">'],
            [e($this->assetUrl('leaflet.css')), e($this->assetUrl('leaflet.js')), e($this->assetUrl('d3-hierarchy.min.js')), '<script src="' . e($this->assetUrl('texte.js')) . '">', '<script src="' . e($this->assetUrl('bearbeiten.js')) . '">'],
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

    /** Eintrag im Menue von webtrees zu dieser Ansicht (Reihenfolge und Freigabe wie bei jedem Menue in der Verwaltung). */
    public function getMenu(Tree $tree): Menu|null
    {
        if (!$this->apiReady() || !$this->apiTree($tree)) {
            return null;
        }

        return new Menu($this->text('Moderne Ansicht'), $this->pageUrl('Start', $tree), 'menu-family4webtrees', ['rel' => 'nofollow']);
    }

    public function defaultMenuOrder(): int
    {
        return 99;
    }

    /** Die Baeume, die webtrees diesem Benutzer zeigt, nach Titel wie im Menue von webtrees. */
    private function visibleTrees(): array
    {
        $trees = Registry::container()->get(TreeService::class)->all()->filter(fn (Tree $tree): bool => $this->apiTree($tree))->values()->all();
        usort($trees, static fn (Tree $a, Tree $b): int => I18N::comparator()($a->title(), $b->title()));

        return $trees;
    }

    /** Der Baum, mit dem die Ansicht ohne Angabe beginnt: der Standardbaum der Website, sonst der erste sichtbare. */
    private function defaultTree(): Tree|null
    {
        $trees = Registry::container()->get(TreeService::class)->all()->filter(fn (Tree $tree): bool => $this->apiTree($tree));

        return $trees->get(Site::getPreference('DEFAULT_GEDCOM')) ?? $trees->first();
    }

    /** Link in der Fusszeile von webtrees zu dieser Ansicht. */
    public function getFooter(ServerRequestInterface $request): string
    {
        $tree = Validator::attributes($request)->treeOptional();

        if ($tree === null || !$this->apiReady() || !$this->apiTree($tree)) {
            return '';
        }

        return '<div class="wt-footer text-center py-2"><a href="' . e($this->pageUrl('Start', $tree)) . '">' . e($this->text('Moderne Ansicht')) . '</a></div>';
    }

    /**
     * Einstellung "Startseite" (ab Werk aus): "1" bringt nicht angemeldete Besucher von der Startseite von webtrees
     * auf die Startseite dieses Moduls, "2" auch Angemeldete (dann auch von "Meine Seite" von webtrees, wohin webtrees
     * nach dem Anmelden fuehrt) - vorlaeufig (302), nur wenn api4webtrees bereit ist, und nicht mehr, sobald jemand in
     * dieser Sitzung die klassische Ansicht gewaehlt hat. Die Verwaltung und alle anderen Adressen bleiben, wie sie sind.
     *
     * Zeigt webtrees einem Besucher gar keinen Baum (alle verlangen eine Anmeldung), fuehrt die Startseite bei "1" und
     * "2" auf die Anmeldeseite dieser Ansicht statt auf die von webtrees. Eine Adresse dieser Ansicht fuer einen Baum,
     * den webtrees dem Besucher nicht zeigt, weist webtrees selbst ab und leitet zur Startseite - wie bei seinen
     * eigenen Seiten; das Ziel geht dabei verloren.
     */
    public function process(ServerRequestInterface $request, RequestHandlerInterface $handler): ResponseInterface
    {
        if (Validator::queryParams($request)->string('ansicht', '') === 'kern') {
            Session::put('f4w_kern', true);
        }

        $route = $request->getAttribute('route');
        $name  = is_object($route) ? ($route->name ?? '') : '';
        $start = $this->getPreference('startseite', '0');

        if (
            ($name === HomePage::class || $name === TreePage::class || ($name === UserPage::class && $start === '2'))
            && $request->getMethod() === 'GET'
            && ($start === '2' || ($start === '1' && !Auth::check()))
            && Session::get('f4w_kern') !== true
            && $this->apiReady()
        ) {
            $tree = $request->getAttribute('tree');

            if (!$tree instanceof Tree && $name === HomePage::class) {
                $tree = $this->defaultTree();
            }

            if ($tree instanceof Tree && $this->apiTree($tree)) {
                return redirect($this->pageUrl('Start', $tree), 302);
            }

            if (!$tree instanceof Tree && !Auth::check() && $name === HomePage::class && Registry::container()->get(TreeService::class)->all()->isEmpty()) {
                return redirect(route('module', ['module' => $this->name(), 'action' => 'Anmelden']), 302);
            }
        }

        return $handler->handle($request);
    }

    public function getAdminAction(ServerRequestInterface $request): ResponseInterface
    {
        $this->layout = 'layouts/administration';

        return $this->viewResponse($this->name() . '::einstellungen', [
            'title'      => $this->title(),
            'startseite' => $this->getPreference('startseite', '0'),
            'api_ready'  => $this->apiReady(),
            'api_level'  => self::API_LEVEL,
            't'          => fn (string $text, string ...$values): string => $this->text($text, ...$values),
            'trees'      => Registry::container()->get(TreeService::class)->all()->filter(fn (Tree $tree): bool => $this->apiTree($tree))->map(fn (Tree $tree): array => ['title' => $tree->title(), 'url' => $this->pageUrl('Start', $tree)])->values()->all(),
        ]);
    }

    public function postAdminAction(ServerRequestInterface $request): ResponseInterface
    {
        $wahl = Validator::parsedBody($request)->string('startseite', '0');
        $this->setPreference('startseite', in_array($wahl, ['1', '2'], true) ? $wahl : '0');
        FlashMessages::addMessage($this->text('Die Einstellungen wurden gespeichert.'), 'success');

        return redirect($this->getConfigLink());
    }
}
