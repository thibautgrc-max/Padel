# VISION HOUSE

## CENTRE DE CONTRÔLE

**Fondateurs : Thibaut & Colin**
**Version : 0.3.0**
**Statut : En cours de validation opérationnelle**
**Infrastructure : GitHub · Vercel · PostgreSQL**

---

## 1. Notre vision

Vision House a pour ambition de devenir un acteur
majeur du média shopping et du live commerce en France.

Notre objectif est de construire un écosystème
réunissant le commerce, la création de contenu,
l'importation, la distribution et l'innovation.

Le Centre de contrôle constitue l'infrastructure
stratégique et opérationnelle de notre entreprise.

Une vision commune.
Des responsabilités claires.
Des résultats mesurables.

---

## 2. Notre écosystème

### VISION HOUSE VÊTEMENTS

Premier axe de développement commercial.

- Vêtements féminins
- Collections neutres
- Produits tendance
- Sourcing direct auprès des fabricants
- Importation
- Vente en live
- Création de contenu
- Développement communautaire

### VISION HOUSE MAISON

Deuxième axe de développement.

- Mobilier intelligent
- Ameublement moderne
- Mobilier connecté
- Décoration innovante
- Équipements pour l'habitat
- Importation maritime

### VISION HOUSE TECHNOLOGIE

Troisième axe de développement.

- Produits électroniques
- Objets connectés
- Électroménager
- Accessoires technologiques
- Innovations grand public

### VISION HOUSE MÉDIA

Pôle transversal de développement.

- Live shopping
- Création de contenu
- Réseaux sociaux
- Développement communautaire
- Recrutement de présentateurs
- Collaborations commerciales
- Image de marque

---

## 3. Objectifs du Centre de contrôle

- Centraliser les données de Vision House.
- Organiser le travail des fondateurs.
- Réduire la dispersion opérationnelle.
- Structurer les responsabilités.
- Contrôler les importations.
- Suivre les marchandises.
- Enregistrer les ventes.
- Mesurer la rentabilité.
- Faciliter les décisions stratégiques.
- Accompagner la croissance de l'entreprise.

---

## 4. Architecture fonctionnelle

Le Centre de contrôle comprend onze espaces
opérationnels interconnectés.

### 01 — ACCUEIL

Tableau de bord général de Vision House.

- Chiffre d'affaires
- Marge contributive
- Quantités disponibles
- Valorisation des stocks
- Missions en cours
- Commandes en attente
- Alertes opérationnelles
- Accès rapides
- Feuille de route stratégique

### 02 — MISSIONS

Espace de collaboration entre les fondateurs.

- Création libre des missions
- Identification du créateur
- Attribution des responsabilités
- Dates limites
- Notes opérationnelles
- Modification du statut
- Identification du fondateur ayant validé la mission
- Suppression des missions

Statuts disponibles :

- À faire
- En cours
- À valider
- Validée
- Bloquée

Aucune nouvelle mission prédéfinie n'est imposée.

Les fondateurs construisent leur propre organisation
en fonction des priorités réelles de l'entreprise.

### 03 — PRODUITS

Catalogue centralisé des références commerciales.

Informations disponibles :

- Référence SKU unique
- Photographie
- Modèle
- Catégorie
- Couleur
- Taille
- Fournisseur
- Description
- Coût unitaire
- Prix de vente cible
- Seuil d'alerte de stock

Les références peuvent être modifiées.

Chaque référence possède sa propre identité
commerciale et son propre suivi de stock.

### 04 — FOURNISSEURS

Répertoire des partenaires commerciaux.

- Nom du fournisseur
- Coordonnées
- Informations commerciales
- Notes internes
- Consultation des références associées

Les associations reposent actuellement sur
le nom du fournisseur renseigné dans les produits.

### 05 — COMMANDES

Gestion des achats et des importations.

- Sélection de la référence produit
- Quantité commandée
- Coût unitaire
- Montant total
- Référence de commande
- Statut de réception
- Confirmation de réception

Une commande non réceptionnée ne doit pas
augmenter le stock disponible.

La confirmation de réception enregistre
automatiquement l'entrée de marchandises.

La réception est actuellement réalisée
pour la totalité de la commande.

### 06 — STOCKS

Gestion centralisée des marchandises.

- Photographies des références
- Quantités disponibles
- Valorisation des marchandises
- Alertes de stock faible
- Identification des ruptures
- Historique des mouvements
- Ajustements manuels justifiés
- Déduction automatique après une vente

Le stock est calculé à partir des mouvements
enregistrés dans la base de données.

Une sortie supérieure au stock disponible
doit être refusée par le serveur.

### 07 — LIVES

Organisation des sessions de live shopping.

- Nom de la session
- Plateforme commerciale
- Date et heure
- Fondateur responsable
- Statut de la session
- Ventes associées
- Chiffre d'affaires de la session
- Marge contributive de la session

Statuts disponibles :

- Prévu
- En cours
- Terminé
- Annulé

Les ventes sont enregistrées manuellement
dans le Centre de contrôle.

Aucune synchronisation automatique avec
Whatnot ou TikTok Shop n'est actuellement active.

### 08 — VENTES

Enregistrement des opérations commerciales.

- Référence produit
- Quantité vendue
- Prix de vente unitaire
- Frais commerciaux
- Session live associée
- Canal de vente
- Calcul du chiffre d'affaires
- Calcul de la marge contributive
- Actualisation automatique des stocks

Le coût unitaire est enregistré au moment
de la vente afin de préserver son historique.

Une modification ultérieure du coût produit
ne doit pas modifier les anciennes marges.

### 09 — FINANCES

Pilotage des performances commerciales.

- Chiffre d'affaires
- Coût des marchandises vendues
- Frais commerciaux
- Marge contributive
- Dépenses opérationnelles
- Montants des commandes fournisseurs
- Valorisation du stock

Les engagements fournisseurs ne représentent
pas nécessairement des paiements effectués.

Les indicateurs financiers ne remplacent pas
une comptabilité officielle.

### 10 — NOTES

Espace de communication interne.

- Notes
- Idées
- Décisions
- Contenu
- Blocages

Chaque information enregistrée est associée
au profil du fondateur qui l'a créée.

### 11 — ACTIVITÉ

Journal des opérations de Vision House.

- Historique des actions enregistrées
- Identification du profil utilisateur
- Suivi des modifications
- Traçabilité opérationnelle

Le journal d'activité facilite la coordination
entre Thibaut et Colin.

---

## 5. Interconnexion des modules

Toutes les données sont centralisées
dans une base PostgreSQL commune.

Une opération commerciale doit être
enregistrée une seule fois.

Exemple :

1. Création d'une référence produit.
2. Importation de sa photographie.
3. Enregistrement d'une commande de 100 unités.
4. Confirmation de la réception.
5. Stock disponible : 100 unités.
6. Création d'une session live.
7. Enregistrement de 40 unités vendues.
8. Stock disponible : 60 unités.
9. Actualisation du chiffre d'affaires.
10. Actualisation de la marge contributive.
11. Enregistrement dans le journal d'activité.

Les modules utilisent les mêmes références
et les mêmes données commerciales.

---

## 6. Calculs financiers

### Chiffre d'affaires

Quantité vendue × Prix de vente unitaire

### Coût des marchandises vendues

Quantité vendue × Coût unitaire enregistré

### Marge contributive

Chiffre d'affaires
- Coût des marchandises vendues
- Frais commerciaux

### Contribution après dépenses

Marge contributive
- Dépenses opérationnelles enregistrées

### Valorisation du stock

Quantité disponible × Coût unitaire actuel

### Exemple commercial

Quantité réceptionnée : 100 unités

Coût unitaire : 7 euros

Prix de vente unitaire : 15 euros

Quantité vendue : 40 unités

Frais commerciaux : 60 euros

Résultats :

- Chiffre d'affaires : 600 euros
- Coût des marchandises vendues : 280 euros
- Frais commerciaux : 60 euros
- Marge contributive : 260 euros
- Stock restant : 60 unités
- Valeur du stock restant : 420 euros

La marge contributive ne constitue pas
le bénéfice net comptable de l'entreprise.

---

## 7. Gestion des photographies

Chaque référence produit peut disposer
d'une photographie enregistrée dans PostgreSQL.

Formats acceptés :

- JPEG
- PNG
- WebP

Taille maximale du fichier : 3 Mo.

Le serveur utilise Pillow pour :

- Vérifier le format de l'image
- Corriger son orientation
- Redimensionner la photographie
- Compresser le fichier
- Convertir la photographie en JPEG

Dimensions maximales après traitement :

1000 × 1000 pixels.

Les photographies sont associées aux références
produits et peuvent être utilisées dans les
différents espaces commerciaux.

Les photographies privées ne sont pas
conservées dans le cache du Service Worker.

---

## 8. Architecture technique

Backend : Python

Framework : Flask

Base de données : PostgreSQL

Connexion à la base : Psycopg

Traitement des photographies : Pillow

Interface : HTML, CSS et JavaScript

Moteur de templates : Jinja

Gestion du code : GitHub

Hébergement : Vercel

Application mobile : Progressive Web App

Communication : HTTPS

Serveur alternatif : Gunicorn

---

## 9. Structure du projet

```text
VisionHouse/
│
├── app.py
├── requirements.txt
├── README.md
├── Dockerfile
├── .gitignore
│
├── templates/
│   ├── base.html
│   ├── index.html
│   └── login.html
│
└── static/
    ├── logo.png
    ├── style.css
    ├── manifest.json
    ├── sw.js
    │
    └── icons/
        ├── apple-touch-icon.png
        ├── icon-192.png
        ├── icon-512.png
        └── icon-maskable-512.png
```

Les icônes doivent respecter cette structure
pour être accessibles depuis le navigateur.

---

## 10. Dépendances

Le fichier requirements.txt contient :

```text
Flask>=3.1,<4
gunicorn>=23,<24
psycopg[binary]>=3.2,<4
Pillow>=11.3,<13
```

Les dépendances sont installées automatiquement
par l'environnement de déploiement compatible.

---

## 11. Variables d'environnement

### DATABASE_URL

Adresse de connexion à PostgreSQL.

Cette variable doit être configurée
dans l'environnement Vercel.

Exemple fictif :

```text
postgresql://USER:PASSWORD@HOST/DATABASE
```

Utiliser la chaîne de connexion fournie
par le prestataire PostgreSQL.

### SECRET_KEY

Clé secrète utilisée pour signer les sessions Flask.

Cette clé doit être longue, aléatoire,
confidentielle et stable entre les déploiements.

### HTTPS

Pour les environnements compatibles :

```text
HTTPS=1
```

Sur Vercel, les cookies sécurisés sont
également activés par la configuration du backend.

### Confidentialité

Ne jamais enregistrer les véritables secrets
dans le dépôt GitHub.

Les anciennes variables DATABASE_PATH
et INVITE_CODE ne sont plus nécessaires
au fonctionnement actuel de l'application.

---

## 12. Installation locale

Prérequis :

- Python 3.12
- Git
- Base PostgreSQL accessible
- Variables d'environnement configurées

Cloner le dépôt :

```bash
git clone URL_DU_DEPOT_GITHUB
```

Accéder au dossier du projet.

Créer un environnement virtuel :

```bash
python3 -m venv .venv
```

Activer sur macOS ou Linux :

```bash
source .venv/bin/activate
```

Activer sur Windows PowerShell :

```powershell
.venv\Scripts\Activate.ps1
```

Installer les dépendances :

```bash
pip install -r requirements.txt
```

Configurer DATABASE_URL et SECRET_KEY
dans l'environnement local.

Démarrer Flask :

```bash
flask --app app run
```

Ouvrir :

```text
http://localhost:5000
```

Utiliser de préférence une base de test
distincte de la base de production.

---

## 13. Déploiement sur Vercel

Le dépôt GitHub constitue la source du code.

Vercel exécute l'application Python.

PostgreSQL conserve les données commerciales.

Procédure :

1. Connecter le dépôt GitHub à Vercel.
2. Vérifier la configuration Python.
3. Configurer DATABASE_URL.
4. Configurer SECRET_KEY.
5. Déployer l'application.
6. Vérifier les journaux de déploiement.
7. Vérifier la connexion PostgreSQL.
8. Tester les fonctionnalités.
9. Vérifier la protection des accès.
10. Valider le déploiement opérationnel.

Les modifications du dépôt GitHub peuvent
déclencher un nouveau déploiement automatique.

Le Dockerfile n'est pas nécessaire au
déploiement Vercel actuel.

Son ancienne configuration doit être revue
avant toute utilisation sur un autre hébergeur.

---

## 14. Accès des fondateurs

Deux profils sont disponibles :

- Thibaut
- Colin

L'écran de connexion permet de sélectionner
directement son profil.

Les deux fondateurs utilisent la même
base de données.

Chaque opération est associée au profil
sélectionné lorsque le module le prévoit.

Important :

La sélection directe d'un profil sans mot
de passe ne constitue pas une authentification
sécurisée de l'identité.

Une protection externe de l'accès à
l'application est indispensable avant
toute utilisation avec des données sensibles.

---

## 15. Installation sur iPhone

Après validation du déploiement :

1. Ouvrir Safari.
2. Accéder à l'adresse Vision House.
3. Appuyer sur le bouton de partage.
4. Sélectionner Sur l'écran d'accueil.
5. Confirmer l'installation.

Vision House peut alors être ouverte
depuis son icône sur l'écran d'accueil.

Cette installation PWA ne nécessite pas
de publication sur l'App Store.

---

## 16. Installation sur Android

1. Ouvrir Google Chrome.
2. Accéder à Vision House.
3. Ouvrir le menu du navigateur.
4. Sélectionner Installer l'application
   ou Ajouter à l'écran d'accueil.
5. Confirmer.

Les options disponibles dépendent
du navigateur et du système.

---

## 17. Utilisation sur ordinateur

Navigateurs compatibles :

- Safari
- Google Chrome
- Microsoft Edge
- Firefox

L'interface est conçue pour s'adapter
aux smartphones, tablettes et ordinateurs.

L'installation comme application autonome
dépend des fonctionnalités du navigateur.

---

## 18. Gestion des mises à jour

Version actuelle : 0.3.0

Le Service Worker gère les ressources
graphiques publiques de l'application.

Il peut notamment conserver :

- Feuille de style
- Logo
- Icônes
- Manifest

Les anciennes versions du cache Vision House
sont supprimées lors de l'activation
d'une nouvelle version du Service Worker.

Les données commerciales et les photographies
privées ne sont pas mises en cache par celui-ci.

Une connexion Internet est nécessaire
pour les opérations commerciales.

Aucune vente hors connexion n'est
automatiquement enregistrée ou synchronisée.

---

## 19. Sécurité

Principes techniques :

- Connexion HTTPS
- Protection CSRF des formulaires
- Sessions signées
- Cookies sécurisés en production
- Secrets conservés dans l'environnement
- Validation des données côté serveur
- Contrôle des quantités disponibles
- Transactions PostgreSQL
- Protection contre les doubles opérations
  lorsque les formulaires transmettent
  leur identifiant unique de soumission
- Contrôle des photographies importées
- Absence de cache PWA des données privées

Mesures indispensables avant exploitation :

- Restreindre l'accès à la plateforme.
- Protéger les identifiants PostgreSQL.
- Conserver le dépôt GitHub privé.
- Vérifier les permissions des utilisateurs.
- Effectuer des sauvegardes régulières.
- Réaliser une revue de sécurité.

Un dépôt GitHub privé ne rend pas
automatiquement le site Vercel privé.

---

## 20. Sauvegardes

PostgreSQL constitue la source principale
des données de Vision House.

Les sauvegardes doivent inclure :

- Missions
- Produits
- Photographies
- Fournisseurs
- Commandes
- Mouvements de stock
- Sessions live
- Ventes
- Dépenses
- Notes
- Historique

Politique recommandée :

- Sauvegarde quotidienne
- Conservation de plusieurs versions
- Stockage sécurisé
- Vérification régulière de la restauration
- Sauvegarde avant toute migration importante

Utiliser les outils du prestataire PostgreSQL
ou les outils de sauvegarde PostgreSQL adaptés.

Ne jamais supprimer la base de production
sans disposer d'une sauvegarde vérifiée.

---

## 21. Organisation quotidienne

### Chaque matin

- Consulter le Centre de contrôle.
- Identifier les priorités.
- Créer les missions nécessaires.
- Répartir les responsabilités.
- Examiner les commandes en attente.
- Vérifier les alertes de stock.

### Pendant la journée

- Actualiser les missions.
- Enregistrer les nouvelles références.
- Suivre les fournisseurs.
- Enregistrer les commandes.
- Confirmer les réceptions.
- Préparer les sessions live.
- Enregistrer les ventes.
- Partager les informations importantes.

### Chaque soir

- Vérifier les résultats.
- Contrôler les stocks.
- Examiner les marges.
- Valider les missions terminées.
- Identifier les blocages.
- Préparer les priorités du lendemain.

### Chaque semaine

- Analyser les performances commerciales.
- Examiner les références rentables.
- Identifier les produits à réapprovisionner.
- Évaluer les fournisseurs.
- Analyser les sessions live.
- Contrôler les dépenses.
- Définir les prochaines priorités.

---

## 22. Règles opérationnelles

### Règle 1

Chaque référence doit posséder un SKU unique.

### Règle 2

Chaque commande doit être enregistrée
avant sa réception.

### Règle 3

Une réception ne doit être confirmée
qu'après réception effective des marchandises.

### Règle 4

Chaque vente doit être enregistrée une seule fois.

### Règle 5

Chaque ajustement de stock doit être justifié.

### Règle 6

Chaque dépense professionnelle doit être
enregistrée dans l'espace Finances.

### Règle 7

Chaque mission doit avoir un objectif clair.

### Règle 8

Les données du Centre de contrôle doivent
être régulièrement comparées aux données
réelles de l'entreprise.

---

## 23. Validation fonctionnelle V0.3

Les tests suivants doivent être réalisés
avant la mise en exploitation.

### Accès

- [ ] Accès au profil Thibaut
- [ ] Accès au profil Colin
- [ ] Déconnexion
- [ ] Protection externe de la plateforme

### Missions

- [ ] Création d'une mission
- [ ] Attribution à un fondateur
- [ ] Modification du statut
- [ ] Validation d'une mission
- [ ] Identification du créateur
- [ ] Identification du validateur
- [ ] Suppression d'une mission

### Produits

- [ ] Création d'une référence
- [ ] Importation d'une photographie
- [ ] Modification des informations
- [ ] Modification de la photographie
- [ ] Suppression de la photographie
- [ ] Vérification du SKU unique

### Commandes et stocks

- [ ] Création d'une commande
- [ ] Confirmation de réception
- [ ] Actualisation du stock
- [ ] Refus d'une double réception
- [ ] Ajustement manuel du stock
- [ ] Vérification des alertes
- [ ] Refus d'une sortie excessive

### Lives et ventes

- [ ] Création d'une session live
- [ ] Modification du statut
- [ ] Enregistrement d'une vente
- [ ] Association à une session live
- [ ] Déduction automatique du stock
- [ ] Calcul du chiffre d'affaires
- [ ] Calcul de la marge
- [ ] Refus d'une vente supérieure au stock
- [ ] Vérification des doubles soumissions

### Finances

- [ ] Enregistrement d'une dépense
- [ ] Vérification des indicateurs
- [ ] Vérification des calculs
- [ ] Vérification de la valorisation du stock

### Collaboration

- [ ] Création d'une note
- [ ] Consultation depuis les deux profils
- [ ] Vérification du journal d'activité
- [ ] Vérification des données partagées

### Application

- [ ] Affichage sur ordinateur
- [ ] Affichage sur tablette
- [ ] Affichage sur iPhone
- [ ] Installation PWA
- [ ] Affichage du logo
- [ ] Actualisation du Service Worker
- [ ] Vérification du mode hors connexion

---

## 24. Feuille de route logicielle

### V0.1 — Fondations

- Centre de contrôle
- Missions
- Produits
- Commandes
- Stocks
- Ventes
- Finances
- Notes
- Activité

### V0.2 — Centralisation opérationnelle

- PostgreSQL
- Collaboration entre fondateurs
- Modification des références
- Gestion des fournisseurs
- Gestion des sessions live
- Ajustements de stock
- Protection des opérations simultanées

### V0.3 — Centre de contrôle

- Identité visuelle noir et or
- Photographies des références
- Catalogue enrichi
- Prix de vente cible
- Alertes personnalisées
- Traçabilité des missions
- Interface mobile optimisée
- Interconnexion des modules
- Service Worker actualisé

### V0.4 — Gestion commerciale avancée

Fonctionnalités envisagées :

- Réceptions partielles
- Gestion des retours
- Annulation des ventes
- Suivi des paiements fournisseurs
- Export des données
- Analyses par catégorie
- Analyses par période
- Historique des coûts d'achat
- Gestion avancée des importations

### V0.5 — Développement média

Fonctionnalités envisagées :

- Calendrier éditorial
- Planification des contenus
- Gestion des présentateurs
- Suivi des audiences
- Gestion des collaborations
- Analyse des performances média

### V1.0 — Vision House Intelligence

Objectifs à long terme :

- Assistant stratégique intelligent
- Analyse automatisée des données
- Recommandations de réapprovisionnement
- Prévisions commerciales
- Prévisions financières
- Automatisation des tâches répétitives
- Gestion avancée des équipes
- Intégrations e-commerce selon les API disponibles
- Infrastructure adaptée au changement d'échelle

Les fonctionnalités futures ne sont pas
considérées comme actuellement disponibles.

---

## 25. Principes fondamentaux

La technologie doit servir l'exécution.

Chaque fonctionnalité doit répondre
à un besoin réel de l'entreprise.

Chaque donnée doit permettre
de prendre de meilleures décisions.

La croissance doit être structurée,
mesurable et durable.

Notre ambition est immense.

Notre exécution doit être méthodique.

---

## 26. Propriété intellectuelle

VISION HOUSE

Projet privé et confidentiel.

Tous droits réservés.

Le code source, les informations commerciales,
les données internes et les éléments graphiques
ne peuvent être diffusés sans autorisation.

---

# VISION HOUSE

## THIBAUT & COLIN

Construire.
Structurer.
Exécuter.
Développer.

CENTRE DE CONTRÔLE — V0.3.0
