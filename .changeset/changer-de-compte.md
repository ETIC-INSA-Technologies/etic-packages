---
"@etic-insa/auth": minor
"@etic-insa/ui": minor
---

Changer de compte depuis une application. `useAuth().changerDeCompte()` (route `GET
/login?choisir_compte=true` d'`etic_auth`) envoie au choix du compte d'ETIC Members, où l'on passe à
un autre compte connecté ou en ajoute un ; la session remplacée est révoquée au retour,
et les données gardées en cache pour le compte précédent sont relues. Le menu du
compte d'`AppShell` accueille « Changer de compte » (`compte.onChangerDeCompte`) ou, pour une
application qui tient plusieurs sessions, « Ajouter un compte » (`onAjouterCompte`), la liste des
autres comptes (`autresComptes`, connectés ou `deconnecte`) et « Déconnecter tous les comptes »
(`onToutDeconnecter`). Rien ne change sans ces propriétés.
