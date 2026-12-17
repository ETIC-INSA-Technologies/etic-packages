# @etic-insa/auth

## 0.8.0

### Minor Changes

- 3d98172: Changer de compte depuis une application. `useAuth().changerDeCompte()` (route `GET
/login?choisir_compte=true` d'`etic_auth`) envoie au choix du compte d'ETIC Members, où l'on passe à
  un autre compte connecté ou en ajoute un ; la session remplacée est révoquée au retour,
  et les données gardées en cache pour le compte précédent sont relues. Le menu du
  compte d'`AppShell` accueille « Changer de compte » (`compte.onChangerDeCompte`) ou, pour une
  application qui tient plusieurs sessions, « Ajouter un compte » (`onAjouterCompte`), la liste des
  autres comptes (`autresComptes`, connectés ou `deconnecte`) et « Déconnecter tous les comptes »
  (`onToutDeconnecter`). Rien ne change sans ces propriétés.

## 0.7.0

### Minor Changes

- bad6b85: Côté Python : une réponse `4xx` sans l'enveloppe d'erreur d'ETIC Members (celle du routeur pendant
  un redéploiement) est rejouée comme une panne, puis journalisée « etic_members : injoignable » et
  non plus « requête refusée » ; elle n'est plus prise pour un refus d'ETIC Members (un `401` ou un
  `403` sans enveloppe n'alerte plus sur les identifiants de l'application). `reessayable(statut,
code)`, exporté, donne la même décision à un client HTTP de l'application.

## 0.6.0

### Minor Changes

- 85b8151: Côté serveur (`etic-insa-auth`), exportés par `etic_auth` : `developper(permissions,
implications)`, l'expansion des permissions par leurs implications qu'applique `AuthEtic` au
  principal, pour des droits calculés hors session ; `STATUTS_REESSAYABLES` et
  `CODES_DEFINITIFS` (aussi dans `etic_auth.transport`), les statuts HTTP rejoués et les
  `error.code` jamais rejoués par le transport vers ETIC Members, pour qu'un client HTTP de
  l'application décide de la même façon. Les anciens noms privés du transport restent.

## 0.5.0

### Minor Changes

- 57ea102: `erreursChamps` : les champs refusés d'une `ErreurApi` (`details.errors[]` de l'enveloppe
  commune), en `{ chemin, msg, type }`, pour placer chaque refus sous son champ.
- 57ea102: `creerQueryClient` : le `QueryClient` commun des applications. Une lecture en échec est
  retentée une fois, jamais sur un refus 4xx (`lectureARetenter`) ; pas de relecture au retour sur
  l'onglet ; données fraîches 30 s (`staleTime` en option) ; mutations jamais rejouées.

## 0.4.1

### Patch Changes

- 77ec440: Côté serveur (`etic-insa-auth`) : le budget d'un appel à ETIC Members (`budget_secondes`, 8 s
  pour l'introspection, les droits, le profil et la révocation) borne désormais l'appel entier, et
  non plus le seul lancement des nouvelles tentatives. Chaque tentative a pour délai le plus court
  de `timeout_secondes` et du budget restant, avec un plancher d'une seconde
  (`DELAI_PLANCHER_TENTATIVE_SECONDES`) ; un `timeout` imposé par l'appelant n'est pas remplacé.
  Un `503` suivi d'une tentative qui pend durait jusqu'à 15 s, au-delà du délai après lequel un
  navigateur ou une carte HubSpot abandonne ; il échoue maintenant vers 8 s. Le verdict ne change
  pas : un dépassement reste une `ErreurAmont("timeout")`, traduite en
  `502 external_service_unavailable`. Le nombre de tentatives, les codes d'erreur et les caches ne
  changent pas.

## 0.4.0

### Minor Changes

- 121f6f1: Côté serveur (`etic-insa-auth`) :

  - `AuthEtic.au_nom_du_membre(request, appel)` devient publique : elle appelle ETIC Members avec
    le jeton d'accès de la session et ferme la session si ETIC Members refuse ce jeton. Sans
    session, `401` : sous `simuler_principal`, `/me` et `/preferences` répondent désormais `401`
    au lieu d'une erreur interne.
  - `MembreInconnu`, sous-classe d'`ErreurAuth` exportée par `etic_auth` : levée par
    `ClientMembers.droits_membre` quand ETIC Members ne connaît pas le membre (`404`). Toujours
    `502 external_service_unavailable` par défaut, avec `details.raison = "membre_inconnu"`.
  - Docstring de `config.py` : `ConfigSSO.depuis_env` lit les variables qu'il énumère.

## 0.3.0

### Minor Changes

- 7eee8d1: Correctifs du client HTTP (`creerClientHttp`) :

  - Un 304 Not Modified n'est plus pris pour une redirection (`redirection_refusee`) : il lève
    `not_modified` (`CODE_NON_MODIFIE`, nouvel export, `status` 304), en JSON comme en
    `lireBlob`. Il n'arrive que si l'application pose elle-même `If-None-Match` ou
    `If-Modified-Since`.
  - Le message de repli d'une erreur sans enveloppe (proxy, page HTML, corps vide) se termine par
    le statut HTTP : « La requête n'a pas abouti. (HTTP 413) », « Ressource introuvable.
    (HTTP 404) ». Les codes ne changent pas ; une application qui comparait ces textes de repli
    doit les mettre à jour.
  - Garde interne contre le 401 tardif : une requête partie avec un jeton que `jeton()` ne rend
    plus (reconnexion pendant la requête) n'appelle plus `surNonAuthentifie`, qui ne purge donc
    jamais le nouveau jeton ; l'`ErreurApi` 401 est levée dans tous les cas. La signature du
    rappel ne change pas (`(erreur) => void`) et le jeton ne quitte toujours pas l'en-tête
    `Authorization`. Rien à faire côté application, sauf retirer une comparaison de jetons
    qu'elle ferait elle-même dans le rappel.
  - La base et les chemins sont résolus sur une même adresse de référence, lue une fois à la
    création du client. Une `base` malformée ne fait pas échouer la création (ni l'import du
    module qui crée le client) : chaque requête est rejetée par une `TypeError`.

## 0.2.0

### Minor Changes

- 35a5622: Client HTTP commun : `creerClientHttp({ base, jeton?, redirections?, credentials?, surNonAuthentifie?, delaiMax? })` rend `get`, `post`, `put`, `patch`, `delete`, `lireBlob` et `url`. Il remplace les clients écrits par chaque application (le README dit comment migrer depuis ceux d'ETIC Members et d'ETIC Docs) : toute requête qui n'aboutit pas lève une `ErreurApi` (statut, code, message, détails de l'enveloppe d'erreur) ; une page HTML reçue à la place de JSON est signalée (`reponse_non_json`) au lieu de passer pour une réponse. Le corps d'une requête est un seul paramètre : un `FormData`, un `Blob`, un `URLSearchParams` ou un `ArrayBuffer` part tel quel, le reste en JSON. Une réponse vide (204 ou 200 vide) rend `null`, que react-query accepte. `chaineRequete` construit la chaîne de requête (valeurs vides omises, dans un tableau aussi ; tableaux répétés) et `url(chemin, query?)` l'URL complète d'une navigation.

  Une requête est abandonnée après 30 s (`delai_depasse`). `delaiMax`, sur le client ou sur une requête (`lireBlob` compris, pour un gros fichier), accepte `Infinity` ou `null` (aucun délai), est plafonné à 2^31-1 ms et lève une `RangeError` pour une valeur ≤ 0 ou non finie. Sans `AbortSignal.any` (Safari avant 17.4), les signaux sont combinés par des écouteurs.

  Le jeton fourni par l'application part dans l'en-tête `Authorization` et nulle part ailleurs. Avec un jeton, les redirections sont refusées par défaut (`redirections: "refusees"`, erreur `redirection_refusee`, aussi pour une réponse 3xx reçue telle quelle sous Node) : une API FastAPI qui redirige un chemin à la barre oblique finale près (`redirect_slashes`, 307) fait alors échouer l'appel, le chemin doit être écrit exactement comme la route. Un chemin qui ne commence pas par un seul `/`, qui contient un espace ou un caractère de contrôle, ou dont l'URL résolue quitte l'origine de la base, lève une `TypeError` (erreur de programmation). Si `surNonAuthentifie` lève, l'appelant reçoit quand même l'erreur 401 et l'exception est signalée par `reportError`.

  Sans enveloppe d'erreur, le code et le message viennent d'une seule table, alignée sur les backends : `unauthenticated` (401), `forbidden` (403), `not_found` (404), `conflict` (409), `validation_error` (422), `not_implemented` (501), `external_service_unavailable` (502, 503), `internal_error` pour tout autre 5xx et `http_<statut>` pour tout autre 4xx. Pour `creerClientAuth`, qui repose sur ce client, un 404, un 409, un 422 et un 501 changent donc de code (avant : `http_404`…, `internal_error` pour le 501).

## 0.1.0

### Minor Changes

- e6f3f9e: Première version : connexion à ETIC Members des deux côtés. Serveur (`etic-insa-auth` sur
  PyPI, même numéro) : SSO avec PKCE, session serveur aux jetons chiffrés, introspection à
  chaque requête, rafraîchissement sous verrou, gardes de permission, contrôle d'origine, cookie
  `__Host-` en HTTPS et thème partagé. Navigateur : session, droits pour l'affichage et thème partagé, pour React.
