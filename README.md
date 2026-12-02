# Francisco Mahatia — Portfolio professionnel

Portfolio React.js personnalisé à partir de **Jenna – Personal Portfolio ReactJs Template**. Version 2.0.0 — décembre 2026.

## Contenu

- CV et parcours synchronisés avec le CV professionnel de décembre 2026.
- 22 fiches (20 réalisations professionnelles et 2 fiches de compétences transversales DevOps/IA), filtres par domaine, recherche, détails et technologies.
- 6 expériences professionnelles, 9 catégories de compétences et 2 formations.
- Images WebP optimisées, captures publiques issues du portfolio initial, capture ZELTY anonymisée, illustrations vectorielles conceptuelles explicitement identifiées.
- Navigation responsive, accessibilité clavier, réduction des animations si demandée par le navigateur, téléchargement local du CV PDF.
- Formulaire de contact à deux modes : `mailto:` par défaut, ou envoi réel via un proxy serveur Web3Forms optionnel. Aucun secret dans le code frontend.

## 1. Installation et lancement (VS Code)

Prérequis : Node.js 22 LTS, npm, connexion Internet pour télécharger les dépendances. Ouvrir le dossier contenant `package.json` dans VS Code.

```bash
npm ci
npm start
```

Ouvrir `http://localhost:3000`. La structure CRA/React 18 du template et son `package-lock.json` sont conservés. Les dépendances historiques restent déclarées pour conserver le verrouillage reproductible ; les composants et ressources de démonstration inutilisés ont été retirés. En cas de problème spécifique à Node 22, essayer Node 20 sur un environnement de test compatible avec le projet, puis traiter les dépendances anciennes avant publication. Ne pas lancer `npm audit fix --force` sans examiner les conséquences.

## 2. Vérification, tests et compilation

```bash
npm run verify
npm test -- --runInBand
npm run build
```

- `verify` contrôle la structure des fiches, les dates professionnelles, la présence du CV et des images, les liens HTTPS et les métadonnées.
- Les tests React/Jest couvrent la recherche, les filtres et la fenêtre de détails.
- `build/` contient les fichiers statiques à publier. La compilation de production ne doit pas être confondue avec `npm start`.
- À la livraison, la vérification de contenu et l'analyse syntaxique des sources JSX ont réussi. L'installation npm, le build CRA et les tests React dans un navigateur n'ont pas pu être exécutés dans l'environnement de réalisation : le DNS du registre npm n'était pas accessible. Les tests sont fournis pour votre poste et GitLab. Le pipeline et Docker sont préparés mais non exécutés ici.

## 3. Architecture

```text
src/
  App.js                  # Route principale et animations AOS
  index.js                # Point d'entrée React
  components/             # Composants Jenna adaptés + Education
    Projects.jsx          # Recherche, filtres, cartes
    Modal.jsx             # Détails, dialog natif accessible
    Projects.test.jsx     # Tests UI
    Service.jsx           # Catégories de compétences
    ContactForm.jsx       # Mailto ou envoi via serveur configuré
  data/HomePagdData.json  # Source principale des données professionnelles
  pages/Home.jsx          # Assemblage des sections
  scss/                   # SCSS Jenna + _portfolio.scss
public/
  cv/                     # CV PDF 2026
  images/projects/        # Illustrations SVG + ZELTY anonymisé
  images/                 # Photos, captures WebP et carte de partage
  index.html              # SEO et métadonnées
  favicon.svg / .ico
scripts/verify-content.cjs
server/contact.cjs        # Proxy contact optionnel, sans dépendance
Dockerfile, compose.yaml, nginx.conf
.gitlab-ci.yml
```

## 4. Modifier le contenu

Éditer `src/data/HomePagdData.json` pour les textes, projets, compétences, expériences, formations et liens. Les illustrations sont des SVG indépendants et éditables. Le design personnalisé est regroupé dans `src/scss/_portfolio.scss`. Le template Jenna et sa licence originale sont conservés. Le CV à télécharger se trouve dans `public/cv/CV_HAJANIAINA_Mahatia_Francisco.pdf` ; remplacer ce fichier si le CV évolue. Les liens de téléchargement sont dans Header, Hero et Contact.

### Ajouter un projet

Ajouter une entrée à `projects.allProjects` avec `id`, `title`, `category`, `company`, `subTitle`, `context`, `features`, `contributions`, `technologies`, `thumbUrl`, `visualType` et, le cas échéant, `status` et `url`. Placer un visuel dans `public/images/projects/`. Ne publier que les liens que vous êtes autorisé à partager. L'interface indique explicitement si le visuel est une illustration et non une capture.

## 5. Déploiement statique

Après compilation, servir le **contenu** de `build/` dans la racine web d'un serveur Nginx, Apache ou hébergement statique. Le projet utilise des chemins absolus et est prévu pour un domaine ou sous-domaine dédié, par exemple `https://portfolio.votre-domaine.tld/` (exemple fictif). Pour une publication dans un sous-répertoire, adapter les chemins des ressources et le basename de React Router.

Mettre en place HTTPS sur le serveur ou le reverse proxy. Dans `public/index.html`, remplacer les références de partage relatives par des URL absolues publiques après choix du domaine ; ajouter `canonical`, `og:url` et un sitemap avec les URL réelles si souhaité. Aucun domaine n'a été supposé.

## 6. Docker

```bash
docker compose up -d --build
```

Accès : `http://localhost:8080`. Le port peut être changé via `PORTFOLIO_PORT` dans l'environnement shell. Le Dockerfile construit l'application avec Node puis la sert via Nginx. La configuration inclut gzip, cache des ressources et un endpoint de contrôle de santé. Pour un déploiement public, ajouter un reverse proxy TLS et vérifier les ports exposés.

```bash
docker compose logs -f
docker compose down
```

## 7. GitLab CI/CD

1. Créer ou utiliser un dépôt GitLab. Initialiser Git localement si nécessaire ; aucune métadonnée `.git` ni historique privé n'est fourni dans l'archive.
2. Pousser les sources sur GitLab ; le pipeline `.gitlab-ci.yml` utilise un Runner Docker, installe les dépendances, vérifie les données, exécute les tests puis construit `build/` en artifact.
3. Le job de déploiement est **manuel** et uniquement disponible sur la branche par défaut lorsque les variables nécessaires existent. Il synchronise l'artifact statique avec `rsync` via SSH (sans suppression automatique des fichiers distants).
4. Dans **Settings > CI/CD > Variables**, configurer les variables suivantes. Protéger la branche et les variables, limiter les droits du compte de déploiement, utiliser un environnement de production protégé si disponible.

| Variable | Type | Usage |
|---|---|---|
| `DEPLOY_HOST` | Variable | Hôte DNS ou IPv4 du serveur |
| `DEPLOY_USER` | Variable | Compte SSH dédié |
| `DEPLOY_PATH` | Variable | Racine web absolue dédiée, existante et accessible en écriture |
| `SSH_PRIVATE_KEY` | File | Clé privée SSH de déploiement ; ne jamais versionner |
| `SSH_KNOWN_HOSTS` | File | Clé hôte SSH connue et vérifiée hors bande |

La clé privée doit être gérée via les variables GitLab, jamais dans le dépôt. Le job impose la vérification de l'identité de l'hôte. Vérifier le chemin distant et le fonctionnement du serveur avant le premier déploiement. Ne pas utiliser le compte root. Pour un déploiement Docker distant, utiliser le Dockerfile et Compose séparément, ou adapter le pipeline à un registre d'images de votre organisation.

## 8. Formulaire de contact : envoi réel optionnel

Le template original contenait une clé Web3Forms directement dans le JavaScript. Elle a été retirée : révoquer ou renouveler cette ancienne clé si nécessaire. Par défaut, le formulaire utilise `mailto:` et ne fait aucun appel à un serveur. Pour conserver l'envoi réel de messages, un proxy Node.js indépendant est fourni dans `server/contact.cjs`.

**Serveur** : définir les variables d'environnement de façon sécurisée, sans les placer dans le dépôt :

| Variable serveur | Rôle |
|---|---|
| `CONTACT_WEB3FORMS_ACCESS_KEY` | Clé Web3Forms, secrète, uniquement sur le serveur |
| `CONTACT_ALLOWED_ORIGIN` | Origine exacte du portfolio, ex. `http://localhost:3000` en local |
| `CONTACT_PORT` | Port d'écoute, défaut 8787 |
| `CONTACT_BIND_HOST` | Adresse d'écoute, défaut 127.0.0.1 |

Lancer `npm run contact:server`. En local, créer `.env.local` (ignoré par Git) avec `REACT_APP_CONTACT_ENDPOINT=http://localhost:8787/api/contact`, puis relancer `npm start`. Cette variable publique contient seulement une URL, jamais de secret. En production, publier le proxy derrière HTTPS, configurer l'origine exacte du site, et définir `REACT_APP_CONTACT_ENDPOINT` à l'URL HTTPS de l'API avant le build (variable GitLab publique ou argument Docker). Le proxy reste un service distinct : le Compose livré ne le lance pas automatiquement. Prévoir un gestionnaire de processus et un reverse proxy TLS. Le serveur filtre l'origine, valide les champs, limite la taille du corps et le nombre de requêtes par adresse IP, et n'envoie la clé qu'au prestataire. Si le serveur est derrière un reverse proxy, configurer aussi le rate limiting sur le proxy afin de distinguer les visiteurs ; ajouter une protection anti-bot adaptée à un formulaire exposé publiquement et vérifier les obligations de confidentialité. Web3Forms et l'envoi réel nécessitent une clé valide et un accès réseau au prestataire ; ils n'ont pas été testés avec une clé réelle.

## 9. Confidentialité et publication

- Le PDF interne des projets eMoney, les fichiers originaux ZELTY non anonymisés, les données clients, les informations réseau internes et les historiques Git ne sont pas inclus.
- Les projets internes sont décrits au niveau métier et technique général. Les statuts d'étude/stabilisation et de validation terrain ne sont pas présentés comme une homologation ou une mise en production définitive.
- Les liens LinkedIn et GitHub proviennent du template ou de son dépôt d'origine ; les liens des sites publics proviennent du template. Leur disponibilité actuelle et leur autorisation de diffusion n'ont pas été vérifiées en ligne. Les liens de démonstration privés ou des APK tiers ont été écartés.
- Les projets anciens du template qui ne figurent pas dans le CV actualisé (notamment Allianz France, ProovStation/tarification, Run Destockage) n'ont pas été réintroduits sans confirmation. Le CV corrigé prévaut aussi pour les dates et intitulés d'employeurs.
- Le téléphone et l'e-mail reprennent le CV actualisé. Le téléphone du template différait ; vérifiez que le numéro du CV est celui que vous souhaitez publier. Confirmer également les outils IA effectivement maîtrisés et les permissions de diffusion des captures, logos, photos et PDF avant publication.
- Aucune clé API, mot de passe, adresse IP privée, configuration de production ou source propriétaire des projets professionnels n'a été ajoutée.

## 10. Recette avant publication

- [ ] `npm ci`, `npm run verify`, `npm test -- --runInBand`, `npm run build` réussissent.
- [ ] Vérifier ordinateur, tablette et mobile (320–1440 px), navigation, menu mobile et absence de débordement.
- [ ] Tester recherche, filtres, ouverture/fermeture des détails à la souris et au clavier (Échap), et bouton « afficher plus ».
- [ ] Télécharger et ouvrir le CV PDF depuis l'en-tête, l'accueil et le contact.
- [ ] Vérifier téléphone, e-mail, liens LinkedIn/GitHub et liens des sites externes.
- [ ] Tester le formulaire : champs requis, adresse e-mail, ouverture de la messagerie sur les appareils cibles. Pour une transmission serveur réelle, configurer et tester le proxy fourni, son anti-spam et la gestion des données personnelles.
- [ ] Vérifier le SEO, les métadonnées sociales, HTTPS, le domaine, la compression et les performances Lighthouse sur le site réellement hébergé.
- [ ] Vérifier les droits de diffusion des captures et contenus professionnels.

## Licence

Voir le fichier `LICENSE` conservé du template fourni. Les contenus personnels et professionnels et les marques tierces ne font pas l'objet d'une autorisation de réutilisation implicite.
