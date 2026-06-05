const sections = [
  { id: "objectif", title: "Objectif du cours" },
  { id: "setup", title: "Installation Playwright" },
  { id: "structure", title: "Structure des tests" },
  { id: "selectors", title: "Sélecteurs: id, class, role" },
  { id: "navigation", title: "Pages et navigation du projet" },
  { id: "cheatsheet", title: "Aide-memoire detaille" },
  { id: "assertions", title: "Assertions indispensables" },
  { id: "api", title: "Tests API" },
  { id: "debug", title: "Debug: screenshot, video, trace" },
  { id: "progression", title: "Progression recommandée" },
];

const cheatEntries = [
  {
    id: "test",
    title: "test()",
    definition: "Declare un cas de test executable par Playwright.",
    syntaxe: `test("description du scenario", async ({ page }) => {
  // etapes du test
});`,
    exemple: `test("affiche la page de connexion", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "ComptaManager" })).toBeVisible();
});`,
    erreurs: [
      "Oublier async sur la fonction",
      "Ne pas await les actions asynchrones",
      "Nom de test trop vague (ex: test 1)",
    ],
  },
  {
    id: "goto",
    title: "goto()",
    definition: "Navigue vers une URL.",
    syntaxe: `await page.goto("/chemin");
await page.goto("http://localhost:5180/login");`,
    exemple: `await page.goto("/dashboard");
await expect(page).toHaveURL(/\\/dashboard$/);`,
    erreurs: [
      "Utiliser une URL absolue alors que baseURL est deja configuree",
      "Oublier le / initial pour un chemin relatif",
      "Verifier la page avant stabilisation (ajouter une assertion visible)",
    ],
  },
  {
    id: "locator",
    title: "locator()",
    definition: "Cree une reference vers un ou plusieurs elements du DOM.",
    syntaxe: `page.locator("css-selector");
page.locator("#id");
page.getByRole("button"); // preferable`,
    exemple: `const ligne = page.locator("tr", { hasText: "Client Beta" });
await ligne.getByRole("button", { name: "Supprimer" }).click();`,
    erreurs: [
      "Utiliser des selecteurs CSS fragiles (.btn-primary:nth-child(3))",
      "Ne pas preferer getByRole/getByLabel/getByTestId quand possible",
    ],
  },
  {
    id: "getbyrole",
    title: "getByRole()",
    definition: "Trouve un element via son role ARIA et son nom accessible.",
    syntaxe: `page.getByRole("button", { name: "Se connecter" });
page.getByRole("link", { name: "Factures" });
page.getByRole("heading", { name: "Tableau de bord" });`,
    exemple: `await page.getByRole("button", { name: "Deconnexion" }).click();`,
    erreurs: [
      "Nom inexact (casse, espaces, accents)",
      "Plusieurs elements correspondants sans affinage",
      "Element sans texte accessible (ajouter aria-label cote app)",
    ],
  },
  {
    id: "gettext",
    title: "getByText()",
    definition: "Trouve un element contenant un texte visible.",
    syntaxe: `page.getByText("Mode lecture seule");
page.getByText(/invalides/i);`,
    exemple: `await expect(page.getByText("Identifiants invalides")).toBeVisible();`,
    erreurs: [
      "Texte present dans le DOM mais masque visuellement",
      "Correspondance trop large sur de longs paragraphes",
    ],
  },
  {
    id: "getbylabel",
    title: "getByLabel()",
    definition: "Trouve un champ de formulaire via son label associe.",
    syntaxe: `page.getByLabel("Email");
page.getByLabel("Mot de passe");`,
    exemple: `await page.getByLabel("Email").fill("admin@compta.local");
await page.getByLabel("Mot de passe").fill("admin123");`,
    erreurs: [
      "Label absent ou mal lie (for/id)",
      "Plusieurs champs avec le meme label",
    ],
  },
  {
    id: "getbyplaceholder",
    title: "getByPlaceholder()",
    definition: "Trouve un champ via son attribut placeholder.",
    syntaxe: `page.getByPlaceholder("Numero");
page.getByPlaceholder("Rechercher (numero ou client)");`,
    exemple: `await page.getByPlaceholder("Client").fill("Client Test");`,
    erreurs: [
      "Placeholder modifie par les devs, test casse",
      "Moins robuste que getByLabel pour l'accessibilite",
    ],
  },
  {
    id: "getbytestid",
    title: "getByTestId()",
    definition: "Trouve un element via data-testid.",
    syntaxe: `page.getByTestId("login-submit");
page.getByTestId("stat-invoice-count");`,
    exemple: `await expect(page.getByTestId("stat-profit")).toBeVisible();`,
    erreurs: [
      "data-testid absent dans l'application",
      "Sur-utilisation des testid au lieu de selecteurs accessibles",
    ],
  },
  {
    id: "fill",
    title: "fill()",
    definition: "Remplit un champ texte, email, password ou numerique.",
    syntaxe: `await locator.fill("valeur");`,
    exemple: `await page.getByLabel("Email").fill("comptable@compta.local");`,
    erreurs: [
      "Saisie avant visibilite/edition du champ",
      "Ne pas tenir compte d'une valeur deja presente",
    ],
  },
  {
    id: "click",
    title: "click()",
    definition: "Clique sur un element interactif.",
    syntaxe: `await locator.click();`,
    exemple: `await page.getByRole("button", { name: "Ajouter" }).click();`,
    erreurs: [
      "Element recouvert ou non interactif au moment du clic",
      "Ne pas attendre l'effet du clic (navigation/rechargement)",
    ],
  },
  {
    id: "check",
    title: "check()",
    definition: "Coche une case a cocher.",
    syntaxe: `await page.getByRole("checkbox", { name: "Se souvenir" }).check();`,
    exemple: `await page.getByLabel("J'accepte les conditions").check();`,
    erreurs: [
      "Utiliser click() sans verifier l'etat final",
      "Confondre checkbox et bouton radio",
    ],
  },
  {
    id: "uncheck",
    title: "uncheck()",
    definition: "Decoche une case a cocher.",
    syntaxe: `await page.getByRole("checkbox", { name: "Option" }).uncheck();`,
    exemple: `await page.getByLabel("Notifications").uncheck();`,
    erreurs: ["Ne pas verifier l'etat initial avant uncheck()"],
  },
  {
    id: "selectoption",
    title: "selectOption()",
    definition: "Selectionne une option dans un select HTML natif.",
    syntaxe: `await locator.selectOption("valeur");
await locator.selectOption({ label: "Payee" });`,
    exemple: `await page.getByTestId("invoice-status").selectOption("En attente");`,
    erreurs: [
      "Confondre value HTML et label visible",
      "L'appliquer a un composant custom non select",
    ],
  },
  {
    id: "hover",
    title: "hover()",
    definition: "Survole un element pour afficher un contenu conditionnel.",
    syntaxe: `await locator.hover();`,
    exemple: `await page.getByRole("button", { name: "Menu" }).hover();`,
    erreurs: [
      "Menu trop fugace sans etape suivante immediate",
      "Absence de stabilisation du composant au survol",
    ],
  },
  {
    id: "expect",
    title: "expect()",
    definition: "Declenche une assertion Playwright avec auto-retry.",
    syntaxe: `await expect(locator).toBeVisible();
await expect(page).toHaveURL(/\\/login$/);`,
    exemple: `await expect(page.getByRole("heading", { name: "Factures" })).toBeVisible();`,
    erreurs: [
      "Oublier await devant expect",
      "Utiliser des matchers Jest non adaptes au DOM Playwright",
    ],
  },
  {
    id: "tobevisible",
    title: "toBeVisible()",
    definition: "Verifie qu'un element est visible a l'ecran.",
    syntaxe: `await expect(locator).toBeVisible();`,
    exemple: `await expect(page.getByText("Total depenses")).toBeVisible();`,
    erreurs: [
      "Element present mais hors ecran ou masque",
      "Confusion avec presence DOM pure (attached)",
    ],
  },
  {
    id: "tohavetext",
    title: "toHaveText()",
    definition: "Verifie le texte d'un element.",
    syntaxe: `await expect(locator).toHaveText("ComptaManager");
await expect(locator).toHaveText(/administrateur/i);`,
    exemple: `await expect(page.getByTestId("stat-invoice-count")).toHaveText("3");`,
    erreurs: [
      "Difference d'espaces/retours ligne non anticipee",
      "Texte distribue sur plusieurs noeuds",
    ],
  },
  {
    id: "tohavevalue",
    title: "toHaveValue()",
    definition: "Verifie la valeur d'un champ de formulaire.",
    syntaxe: `await expect(locator).toHaveValue("admin@compta.local");`,
    exemple: `await expect(page.getByLabel("Email")).toHaveValue("test@compta.local");`,
    erreurs: [
      "Utilisation sur un element non input/textarea/select",
      "Verification avant la fin de la saisie",
    ],
  },
  {
    id: "tohaveurl",
    title: "toHaveURL()",
    definition: "Verifie l'URL courante de la page.",
    syntaxe: `await expect(page).toHaveURL("/dashboard");
await expect(page).toHaveURL(/\\/invoices$/);`,
    exemple: `await page.getByRole("link", { name: "Factures" }).click();
await expect(page).toHaveURL(/\\/invoices$/);`,
    erreurs: [
      "Ne pas tenir compte des query params",
      "Assertion declenchee trop tot apres redirection",
    ],
  },
  {
    id: "screenshot",
    title: "screenshot()",
    definition: "Capture une image de la page ou d'un element.",
    syntaxe: `await page.screenshot({ path: "capture.png" });
await locator.screenshot({ path: "element.png" });`,
    exemple: `await page.screenshot({ path: "test-results/dashboard.png", fullPage: true });`,
    erreurs: [
      "Chemin invalide",
      "Multiplier les captures inutiles alors que retain-on-failure existe deja",
    ],
  },
];

const simpleGuides = {
  test: {
    simple: "En clair: test() est le titre de votre verification. Chaque test verifie un seul objectif.",
    projectExample: "Exemple ComptaManager: verifier que la page /login affiche bien le titre ComptaManager.",
  },
  goto: {
    simple: "En clair: goto() ouvre une page. C'est votre point de depart.",
    projectExample: "Exemple ComptaManager: ouvrir /invoices avant de tester la recherche.",
  },
  locator: {
    simple: "En clair: locator() sert a pointer une zone precise dans la page.",
    projectExample: "Exemple ComptaManager: cibler la ligne contenant Client Beta puis cliquer sur Supprimer.",
  },
  getbyrole: {
    simple: "En clair: getByRole() trouve un element comme un humain le percoit (bouton, lien, titre).",
    projectExample: "Exemple ComptaManager: trouver le bouton Se connecter puis cliquer.",
  },
  gettext: {
    simple: "En clair: getByText() sert quand le texte visible est votre meilleur repere.",
    projectExample: "Exemple ComptaManager: verifier le message Identifiants invalides.",
  },
  getbylabel: {
    simple: "En clair: getByLabel() est ideal pour les formulaires.",
    projectExample: "Exemple ComptaManager: remplir Email et Mot de passe dans /login.",
  },
  getbyplaceholder: {
    simple: "En clair: getByPlaceholder() lit le texte d'aide dans l'input.",
    projectExample: "Exemple ComptaManager: cibler le champ de recherche factures par son placeholder.",
  },
  getbytestid: {
    simple: "En clair: getByTestId() utilise une balise technique stable pour les tests.",
    projectExample: "Exemple ComptaManager: verifier stat-invoice-count sur le dashboard.",
  },
  fill: {
    simple: "En clair: fill() ecrit une valeur dans un champ.",
    projectExample: "Exemple ComptaManager: saisir comptable@compta.local dans le champ Email.",
  },
  click: {
    simple: "En clair: click() reproduit l'action du clic utilisateur.",
    projectExample: "Exemple ComptaManager: cliquer sur Ajouter pour creer une facture.",
  },
  check: {
    simple: "En clair: check() coche une case et garantit l'etat coche.",
    projectExample: "Exemple generique: cocher J'accepte les conditions dans un formulaire.",
  },
  uncheck: {
    simple: "En clair: uncheck() decoche une case.",
    projectExample: "Exemple generique: desactiver une option Notifications.",
  },
  selectoption: {
    simple: "En clair: selectOption() choisit une valeur dans une liste select.",
    projectExample: "Exemple ComptaManager: choisir En attente dans le statut de facture.",
  },
  hover: {
    simple: "En clair: hover() simule le passage de la souris sur un element.",
    projectExample: "Exemple generique: ouvrir un menu qui apparait au survol.",
  },
  expect: {
    simple: "En clair: expect() confirme le resultat attendu apres une action.",
    projectExample: "Exemple ComptaManager: verifier l'URL /dashboard apres connexion.",
  },
  tobevisible: {
    simple: "En clair: toBeVisible() verifie que l'element est vraiment visible a l'ecran.",
    projectExample: "Exemple ComptaManager: verifier que le bandeau lecture seule est visible pour Lecteur.",
  },
  tohavetext: {
    simple: "En clair: toHaveText() compare le texte affiche avec votre attendu.",
    projectExample: "Exemple ComptaManager: verifier que stat-invoice-count affiche 3 (ou revele le bug).",
  },
  tohavevalue: {
    simple: "En clair: toHaveValue() verifie le contenu d'un champ formulaire.",
    projectExample: "Exemple ComptaManager: verifier que l'email saisi est bien present dans l'input.",
  },
  tohaveurl: {
    simple: "En clair: toHaveURL() confirme que l'utilisateur est sur la bonne page.",
    projectExample: "Exemple ComptaManager: apres clic Factures, URL finit par /invoices.",
  },
  screenshot: {
    simple: "En clair: screenshot() capture une preuve visuelle.",
    projectExample: "Exemple ComptaManager: capturer le dashboard quand un test echoue.",
  },
};

export default function CoursePage() {
  return (
    <div className="container py-4" data-testid="course-page">
      <div className="course-hero card border-0 shadow-sm mb-4">
        <div className="card-body p-4 p-lg-5">
          <span className="badge text-bg-primary mb-3">Formation Playwright</span>
          <h1 className="h3 mb-2" data-testid="course-title">
            Cours Playwright - ComptaManager
          </h1>
          <p className="text-muted mb-0">
            Version detaillee avec explications simples, exemples concrets et erreurs frequentes
            pour chaque methode.
          </p>
        </div>
      </div>

      <div className="row g-4">
        <aside className="col-lg-3">
          <div className="card shadow-sm position-sticky course-sidebar-card" style={{ top: 84 }}>
            <div className="card-body">
              <h2 className="h6 mb-3 text-uppercase text-muted">Thematiques</h2>
              <nav className="nav flex-column gap-2" data-testid="course-sidebar">
                {sections.map((section) => (
                  <a key={section.id} className="nav-link p-0 course-sidebar-link" href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        <main className="col-lg-9">
          <section id="objectif" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Objectif du cours</h2>
            <p>
              Comprendre comment construire des tests Playwright de maniere methodique: analyser
              une fonctionnalite, preparer un scenario, choisir des selecteurs stables, puis
              ajouter des assertions metier.
            </p>
            </div>
          </section>

          <section id="setup" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Installation Playwright</h2>
            <pre className="bg-dark text-light p-3 rounded" data-testid="course-setup">
{`npm init playwright@latest
npx playwright install
npx playwright test`}
            </pre>
            <p className="mb-0">
              Dans ce projet, les tests d&apos;exemple se trouvent dans <code>tests-exemples/</code>.
              Vos tests doivent etre ecrits dans votre propre dossier <code>tests/</code>.
            </p>
            </div>
          </section>

          <section id="structure" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Structure des tests</h2>
            <ul>
              <li>Un module = un fichier de test (auth, navigation, factures, depenses).</li>
              <li>Un scenario = un test avec un objectif metier unique.</li>
              <li>Un setup commun = <code>beforeEach</code> (ex: connexion comptable).</li>
            </ul>
            </div>
          </section>

          <section id="selectors" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Selecteurs: id, class, role</h2>
            <p>Ordre recommande:</p>
            <ol>
              <li>
                <code>getByRole</code> et <code>getByLabel</code>
              </li>
              <li>
                <code>getByTestId</code> (ex: <code>login-email</code>, <code>nav-invoices</code>)
              </li>
              <li>
                Selecteurs CSS (<code>.class</code>, <code>#id</code>) en dernier recours
              </li>
            </ol>
            <p className="mb-0">
              Les classes Bootstrap servent au style. Pour les tests, privilegier les cibles
              metier (role/label/testid).
            </p>
            </div>
          </section>

          <section id="navigation" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Pages et navigation du projet</h2>
            <ul>
              <li>
                Publique: <code>/login</code>, <code>/cours</code>
              </li>
              <li>
                Protegees: <code>/dashboard</code>, <code>/invoices</code>, <code>/expenses</code>,{" "}
                <code>/reports</code>
              </li>
              <li>
                Admin uniquement: <code>/users</code>
              </li>
            </ul>
            </div>
          </section>

          <section id="cheatsheet" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Playwright - Aide-memoire detaille</h2>
              <p className="text-muted mb-4">
                Guide de reference pour construire vos propres tests E2E sur ComptaManager.
                Chaque bloc contient: definition, syntaxe, exemple et erreurs frequentes.
              </p>

              {cheatEntries.map((entry) => (
                <article key={entry.id} id={entry.id} className="border rounded p-3 mb-3 bg-white">
                  <h3 className="h6 mb-2">{entry.title}</h3>
                  <p className="mb-2">
                    <strong>Definition:</strong> {entry.definition}
                  </p>
                  {simpleGuides[entry.id] && (
                    <p className="mb-2">
                      <strong>Phrase simple:</strong> {simpleGuides[entry.id].simple}
                    </p>
                  )}

                  <p className="mb-1">
                    <strong>Syntaxe</strong>
                  </p>
                  <pre className="bg-dark text-light p-2 rounded small">{entry.syntaxe}</pre>

                  <p className="mb-1">
                    <strong>Exemple</strong>
                  </p>
                  <pre className="bg-light border p-2 rounded small">{entry.exemple}</pre>
                  {simpleGuides[entry.id] && (
                    <p className="mb-2">
                      <strong>Exemple ComptaManager:</strong> {simpleGuides[entry.id].projectExample}
                    </p>
                  )}

                  <p className="mb-1">
                    <strong>Erreurs frequentes</strong>
                  </p>
                  <ul className="mb-0">
                    {entry.erreurs.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <article className="border rounded p-3 mb-3 bg-white">
                <h3 className="h6 mb-2">Video</h3>
                <p className="mb-2">
                  <strong>Definition:</strong> enregistrement de l'execution du test.
                </p>
                <p className="mb-2">
                  <strong>Phrase simple:</strong> la video montre exactement ce que Playwright a fait
                  avant l'echec.
                </p>
                <pre className="bg-dark text-light p-2 rounded small">{`// playwright.config.js
use: {
  video: "retain-on-failure"
}`}</pre>
                <p className="mb-1"><strong>Consultation</strong></p>
                <pre className="bg-light border p-2 rounded small">{`npm run report
# ouvrir video.webm du test en echec`}</pre>
                <ul className="mb-0">
                  <li>Eviter video: "on" sur toute la suite (volume important)</li>
                  <li>Analyser la video avec les assertions en echec</li>
                </ul>
              </article>

              <article className="border rounded p-3 mb-3 bg-white">
                <h3 className="h6 mb-2">Trace</h3>
                <p className="mb-2">
                  <strong>Definition:</strong> timeline complete (actions, DOM, reseau) pour rejouer un
                  echec.
                </p>
                <p className="mb-2">
                  <strong>Phrase simple:</strong> la trace est le replay complet du test, etape par
                  etape.
                </p>
                <pre className="bg-dark text-light p-2 rounded small">{`// playwright.config.js
use: {
  trace: "retain-on-failure"
}`}</pre>
                <p className="mb-1"><strong>Consultation</strong></p>
                <pre className="bg-light border p-2 rounded small">{`npx playwright show-trace chemin/vers/trace.zip`}</pre>
                <ul className="mb-0">
                  <li>Ne pas ignorer la trace: elle montre souvent la cause exacte</li>
                  <li>Verifier les requetes API et l'etat du DOM au moment de l'echec</li>
                </ul>
              </article>

              <article className="border rounded p-3 bg-white">
                <h3 className="h6 mb-2">Commandes utiles et hierarchie des selecteurs</h3>
                <p className="mb-2">
                  <strong>Phrase simple:</strong> commencez par les commandes de base, puis utilisez
                  les selecteurs les plus proches de l'utilisateur.
                </p>
                <pre className="bg-light border p-2 rounded small mb-3">{`npx playwright test
npx playwright test tests-exemples/
npx playwright test --headed
npx playwright test --ui
npm run report`}</pre>
                <ol className="mb-0">
                  <li>getByRole</li>
                  <li>getByLabel</li>
                  <li>getByPlaceholder / getByText</li>
                  <li>getByTestId</li>
                </ol>
              </article>
            </div>
          </section>

          <section id="assertions" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Assertions indispensables</h2>
            <ul>
              <li>Visibilite: element present ou absent</li>
              <li>Texte: message attendu (erreur, succes, titre)</li>
              <li>URL: redirection correcte</li>
              <li>Valeur: montant, champ, indicateur</li>
            </ul>
            </div>
          </section>

          <section id="api" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Tests API</h2>
            <p>
              Base recette: <code>https://exercice-qa-cda.vercel.app/_/backend/api</code>
            </p>
            <ul>
              <li>
                Verifier d&apos;abord <code>/health</code>
              </li>
              <li>
                Tester <code>login</code>, puis routes protegees avec token
              </li>
              <li>Verifier 401/403/404/409 selon les cas</li>
            </ul>
            </div>
          </section>

          <section id="debug" className="mb-4 course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Debug: screenshot, video, trace</h2>
            <p>
              Le projet conserve les preuves en echec: capture ecran, video, trace. Utiliser ces
              artefacts pour comprendre si le probleme vient du script ou de l&apos;application.
            </p>
            </div>
          </section>

          <section id="progression" className="course-section card border-0 shadow-sm">
            <div className="card-body">
            <h2 className="h5">Progression recommandee</h2>
            <ol className="mb-0">
              <li>Authentification</li>
              <li>Navigation</li>
              <li>Roles</li>
              <li>Factures et depenses</li>
              <li>API et validations</li>
              <li>Rapport d&apos;anomalie</li>
            </ol>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
