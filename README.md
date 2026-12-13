Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
Failed to create stream fd: Operation not permitted
# Pratika — prototype cliquable

**Choisissez. Réservez. Faites.**

Prototype web statique pour recueillir les retours de participants et d’organisateurs sur une billetterie d’ateliers pratiques et de formations courtes au Bénin.

## Parcours disponibles

- **Participer** : explorer et filtrer des activités, consulter un détail, simuler une réservation et afficher un billet fictif.
- **Organiser** : créer une activité, régler une session, simuler sa publication, consulter des inscriptions d’exemple et enregistrer un versement déjà exécuté.

## Ouvrir la démo

La démo est publiée avec GitHub Pages. Elle n’a pas de base de données ni de compte : les changements restent en mémoire et disparaissent au rechargement.

## Limites de la maquette

- Les activités, personnes, inscriptions, montants, références et billets affichés sont fictifs.
- Aucun paiement, transfert, remboursement ou publication réelle n’est effectué.
- Aucune donnée saisie n’est transmise ou conservée.
- Le parcours financier illustre le suivi et le rapprochement dans Trame. Le transfert est effectué dans l’espace du prestataire de paiement par la plateforme, puis enregistré dans Trame. Trame ne déclenche pas le mouvement de fonds dans cette maquette.
- Les tarifs et frais sont illustratifs et ne constituent pas une offre commerciale.

## Lancer en local

Ouvrir `site/index.html` dans un navigateur, ou servir le dossier `site` avec un serveur HTTP local.

## Structure

- `site/index.html` — document HTML
- `site/styles.css` — styles et responsive
- `site/app.js` — données de démonstration et interactions en mémoire
- `PRODUCT.md` — périmètre et contraintes produit

## Identité

Maquette de référence : [Figma — Pratika](https://www.figma.com/design/GZHuMc8HLGXDRdmGQtvJpv)

## Crédits photos

Les couvertures utilisent des photos Unsplash, chargées depuis leur CDN :

- [McFollis — atelier de peinture](https://unsplash.com/photos/woman-painting-on-a-canvas-at-an-art-workshop-CCQyJGiIVnc)
- [Amrit Das — poterie](https://unsplash.com/photos/potter-shaping-clay-on-a-table-with-tools-FGgRDwqdowM)
- [Vincent Wachowiak — formation sur ordinateur](https://unsplash.com/photos/people-sitting-while-using-laptops-EUh11e_I09k)
- [Samuel Quek — groupe de cyclistes](https://unsplash.com/photos/group-of-cyclists-riding-on-a-city-street-Ch5uaJVcPgY)
