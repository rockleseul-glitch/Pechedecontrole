# Version 1.0

## Améliorations
- Vrai PDF A4 (pdf-lib 1.17.1, licence MIT, embarqué) avec logo, tableaux, pagination, date ; téléchargement et partage.
- Consolidation : sélection libre, nombre sélectionné, détail par bassin, résultat provisoire séparé.
- Statut « Incomplète », progression, navigation entre bassins, duplication sans échantillons.
- Restauration : contrôles détaillés, motif du refus, nombre d’opérations remplacées.
- Mise à jour de l’application plus fiable. Format des données inchangé : aucune migration.

## Tests réussis
- Calculs : un et plusieurs échantillons, g et kg, biomasse kg et t, partiel et complet, arrondis, valeurs manquantes et nulles.
- Sauvegarde : fichier valide accepté ; mauvais format, version, mode et doublons refusés.
- PDF de 5 pages avec 80 échantillons, contrôlé visuellement avant le dernier réglage des sauts de page.
- Chromium, écran 360 px : mise à jour depuis la version précédente sans perte, puis hors connexion : modification, duplication, consolidation, PDF ; JSON invalide, confirmation de restauration, suppression d’un bassin ; aucune erreur JavaScript.

## Non testé
Vrai téléphone Android (installation, redémarrage), partage vers WhatsApp, restauration d’une opération supprimée.

## Points restants
- Les caractères hors alphabet latin (emoji, ≥) deviennent « ? » dans le PDF.
- Un bassin est « incomplet » s’il n’a aucun échantillon, ou pas de biomasse en mode B : l’application ne sait pas combien d’échantillons vous prévoyez.
- Effacer les données du site dans Chrome supprime les opérations : exportez régulièrement.
