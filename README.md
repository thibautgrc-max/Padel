# VISION HOUSE

## Centre de contrôle stratégique et opérationnel

**Fondateurs : Thibaut & Colin**  
**Version : 0.1.0**  
**Statut : MVP en préparation de déploiement**

---

## 1. Notre vision

Vision House a pour ambition de devenir un acteur majeur
du média shopping et du live commerce en France.

Notre objectif est de construire un écosystème réunissant
le commerce, la création de contenu, l'importation,
la distribution et l'innovation technologique.

Cette application constitue le centre de contrôle
de notre entreprise.

Une vision commune.
Des responsabilités claires.
Des résultats mesurables.

---

## 2. Les pôles de développement

### Vision House Vêtements

- Vêtements féminins
- Collections neutres
- Produits tendance
- Sourcing direct auprès des fabricants
- Importation
- Vente en live
- Création de contenu

### Vision House Maison

- Mobilier intelligent
- Ameublement moderne
- Décoration innovante
- Mobilier connecté
- Équipements pour l'habitat
- Importation maritime

### Vision House Technologie

- Produits électroniques
- Objets connectés
- Électroménager
- Accessoires technologiques
- Innovations grand public

### Vision House Média

Pôle transversal destiné à développer la visibilité
et la puissance commerciale de Vision House.

- Live shopping
- Création de contenu
- Réseaux sociaux
- Développement communautaire
- Recrutement de présentateurs
- Collaborations commerciales
- Développement de l'image de marque

---

## 3. Objectifs du logiciel

- Centraliser les informations de l'entreprise.
- Organiser les missions des fondateurs.
- Définir les priorités stratégiques.
- Réduire la dispersion opérationnelle.
- Suivre les commandes fournisseurs.
- Contrôler les stocks.
- Enregistrer les ventes.
- Mesurer les performances financières.
- Faciliter la communication interne.
- Conserver un historique des opérations.
- Structurer le développement de Vision House.

---

## 4. Modules de l'application

### Centre de contrôle

- Indicateurs de performance
- Priorités opérationnelles
- Progression des missions
- Feuille de route stratégique
- Accès rapide aux opérations

### Missions

- Attribution des responsabilités
- Dates limites
- Statuts d'avancement
- Notes opérationnelles
- Suivi des objectifs

### Produits

- Références SKU
- Catégories
- Modèles
- Couleurs
- Tailles
- Fournisseurs
- Coûts unitaires

### Commandes

- Commandes fournisseurs
- Quantités commandées
- Coûts d'achat
- Références de commande
- Confirmation de réception

### Stocks

- Entrées de marchandises
- Sorties de marchandises
- Quantités disponibles
- Actualisation après les ventes

### Ventes

- Enregistrement des ventes
- Quantités vendues
- Prix de vente
- Frais commerciaux
- Identification des sessions live
- Calcul de la marge contributive

### Finances

- Chiffre d'affaires
- Coût des marchandises vendues
- Frais commerciaux
- Dépenses opérationnelles
- Engagements fournisseurs
- Marge contributive

Les indicateurs financiers ne remplacent pas
une comptabilité officielle.

### Notes et idées

- Informations importantes
- Idées de développement
- Opportunités commerciales
- Décisions stratégiques
- Communication entre fondateurs

### Journal d'activité

- Historique des opérations
- Identification des utilisateurs
- Traçabilité des modifications enregistrées

---

## 5. Interconnexion des modules

Les modules utilisent une base de données commune.

Exemple :

1. Création d'un produit.
2. Enregistrement d'une commande de 100 unités.
3. Confirmation de la réception des 100 unités.
4. Actualisation du stock disponible.
5. Enregistrement d'une vente de 40 unités.
6. Actualisation automatique du stock à 60 unités.
7. Actualisation du chiffre d'affaires.
8. Calcul de la marge contributive.

Une opération commerciale doit être enregistrée
une seule fois.

---

## 6. Architecture technique

- Backend : Python
- Framework : Flask
- Base de données : SQLite
- Interface : HTML, CSS et JavaScript
- Serveur de production : Gunicorn
- Conteneurisation : Docker
- Gestion du code : GitHub
- Application mobile : Progressive Web App
- Communication sécurisée : HTTPS

---

## 7. Structure du projet

    vision-house/
    |
    |-- app.py
    |-- requirements.txt
    |-- Dockerfile
    |-- README.md
    |-- .gitignore
    |
    |-- templates/
    |   |-- base.html
    |   |-- login.html
    |   |-- index.html
    |
    |-- static/
        |-- style.css
        |-- manifest.json
        |-- sw.js
        |
        |-- icons/
            |-- icon-192.png
            |-- icon-512.png
            |-- icon-maskable-512.png
            |-- apple-touch-icon.png

---

## 8. Installation locale

Prérequis :

- Python 3.12
- Git
- Un terminal

Cloner le dépôt GitHub privé :

    git clone URL_DU_DEPOT_GITHUB

Accéder au projet :

    cd vision-house

Créer un environnement virtuel :

    python3 -m venv .venv

Activer l'environnement sur macOS ou Linux :

    source .venv/bin/activate

Sur Windows PowerShell :

    .venv\Scripts\Activate.ps1

Installer les dépendances :

    pip install -r requirements.txt

Configurer les variables d'environnement
avant de démarrer le logiciel.

Démarrer l'application :

    python app.py

Ouvrir dans le navigateur :

    http://localhost:5000

---

## 9. Variables d'environnement

SECRET_KEY

Clé secrète utilisée pour sécuriser les sessions.
Elle doit être longue, aléatoire et confidentielle.

INVITE_CODE

Code confidentiel permettant la création
initiale des comptes des fondateurs.

DATABASE_PATH

Emplacement du fichier de base de données.

En production :

    /data/vision_house.db

HTTPS

Activer les cookies sécurisés en production :

    HTTPS=1

PORT

Port utilisé par le serveur de production :

    8000

Ne jamais publier les véritables valeurs
des secrets dans GitHub.

---

## 10. Configuration des comptes

Deux comptes individuels sont prévus :

- Thibaut
- Colin

Chaque fondateur doit disposer de son propre
mot de passe confidentiel.

Longueur minimale : 12 caractères.

Lors de la première connexion :

1. Sélectionner son identité.
2. Définir son mot de passe.
3. Renseigner le code d'invitation.
4. Créer son compte.
5. Accéder au centre de contrôle.

Une fois les deux comptes créés,
désactiver le code d'invitation sur le serveur.

Les mots de passe ne doivent jamais être partagés.

---

## 11. Déploiement en production

Le logiciel nécessite un hébergement capable
d'exécuter une application Python ou Docker.

Procédure :

1. Créer un dépôt GitHub privé.
2. Importer tous les fichiers du logiciel.
3. Connecter le dépôt à un hébergeur compatible.
4. Configurer les variables d'environnement.
5. Configurer un volume de stockage persistant.
6. Monter ce volume dans le dossier /data.
7. Déployer le conteneur Docker.
8. Activer le HTTPS.
9. Vérifier le fonctionnement de l'application.
10. Créer les comptes des fondateurs.

Important :

GitHub héberge le code source.

Un serveur d'application distinct est nécessaire
pour exécuter le backend Python.

GitHub Pages seul ne permet pas de faire
fonctionner cette application.

---

## 12. Installation sur iPhone

Après déploiement HTTPS et configuration PWA :

1. Ouvrir Safari.
2. Accéder à l'adresse de Vision House.
3. Appuyer sur le bouton de partage.
4. Sélectionner Sur l'écran d'accueil.
5. Confirmer l'installation.

L'icône officielle Vision House apparaît
sur l'écran d'accueil.

---

## 13. Installation sur Android

Après déploiement HTTPS et configuration PWA :

1. Ouvrir Google Chrome.
2. Accéder à Vision House.
3. Ouvrir le menu du navigateur.
4. Sélectionner Installer l'application
   ou Ajouter à l'écran d'accueil.
5. Confirmer.

Les options peuvent varier selon le navigateur.

---

## 14. Utilisation sur ordinateur

L'application est accessible depuis
un navigateur compatible :

- Safari
- Google Chrome
- Microsoft Edge
- Firefox

L'interface s'adapte automatiquement
à la taille de l'écran.

---

## 15. Sécurité

Principes de sécurité :

- Dépôt GitHub privé.
- Mots de passe hachés.
- Authentification individuelle.
- Protection CSRF des formulaires.
- Sessions sécurisées.
- Connexion HTTPS en production.
- Secrets conservés sur le serveur.
- Absence de cache PWA des données commerciales.
- Sauvegardes régulières.
- Contrôle des accès.

Les opérations commerciales nécessitent
une connexion Internet.

Avant toute utilisation professionnelle,
effectuer une revue de sécurité et configurer
une limitation des tentatives de connexion.

---

## 16. Sauvegardes

La base de données constitue un actif
essentiel de Vision House.

Politique recommandée :

- Sauvegarde quotidienne.
- Conservation de plusieurs versions.
- Copie sur un espace sécurisé distinct.
- Vérification régulière de la restauration.

Utiliser le mécanisme de sauvegarde SQLite
ou arrêter proprement l'application avant
de copier la base de données.

Ne jamais supprimer le volume de production
sans disposer d'une sauvegarde vérifiée.

---

## 17. Organisation opérationnelle

### Chaque matin

- Consulter les priorités.
- Identifier les missions importantes.
- Répartir les responsabilités.
- Définir les résultats attendus.

### Pendant la journée

- Actualiser les missions.
- Enregistrer les opérations commerciales.
- Partager les informations importantes.
- Identifier les éventuels blocages.

### Chaque soir

- Vérifier les résultats.
- Actualiser les statuts.
- Préparer les priorités du lendemain.

### Chaque semaine

- Analyser les performances.
- Contrôler les stocks.
- Examiner les marges.
- Évaluer les fournisseurs.
- Mesurer l'avancement stratégique.
- Définir les objectifs de la semaine suivante.

---

## 18. Feuille de route logicielle

### Version 0.1 - Fondations

- Centre de contrôle
- Comptes individuels
- Gestion des missions
- Gestion des produits
- Commandes fournisseurs
- Stocks
- Ventes
- Indicateurs financiers
- Notes
- Journal d'activité
- Interface mobile et ordinateur

### Version 0.2 - Optimisation opérationnelle

- Notifications
- Modification des produits
- Réceptions partielles
- Gestion des retours
- Alertes de stock
- Export des données
- Gestion avancée des fournisseurs
- Suivi des paiements

### Version 0.3 - Intelligence commerciale

- Analyse des performances par produit
- Analyse des sessions live
- Rentabilité par catégorie
- Prévisions de ventes
- Recommandations de réapprovisionnement
- Suivi des performances des présentateurs

### Version 0.4 - Développement média

- Calendrier éditorial
- Planification des lives
- Gestion des créateurs de contenu
- Suivi des réseaux sociaux
- Analyse des audiences
- Gestion des collaborations

### Version 1.0 - Vision House Intelligence

- Assistant stratégique intelligent
- Analyse automatisée des données
- Recommandations opérationnelles
- Automatisation des tâches répétitives
- Prévisions financières
- Gestion avancée des équipes
- Intégrations e-commerce selon les API disponibles
- Infrastructure adaptée au changement d'échelle

Les fonctionnalités des versions futures
ne sont pas encore implémentées.

---

## 19. Principes fondamentaux

La technologie doit servir l'exécution.

Chaque fonctionnalité doit répondre
à un besoin réel de l'entreprise.

Les données doivent permettre
de prendre de meilleures décisions.

La croissance doit être structurée,
mesurable et durable.

---

## 20. Propriété intellectuelle

VISION HOUSE

Projet privé et confidentiel.

Tous droits réservés.

Le code source, les informations commerciales,
les données internes et les éléments graphiques
ne peuvent être diffusés sans autorisation.

---

## VISION HOUSE

Thibaut & Colin

Construire.
Structurer.
Exécuter.
Développer.
