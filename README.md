##### URL DU SITE:

[http://chen.projetsmmichamps.fr](http://chen.projetsmmichamps.fr)

##### Audit Opquast:

https://www.notion.so/Opquast-SA-1-05-Ta-passion-en-images-2e1183343f758186a763dc9463c22e4c
##### Description précise de la procédure XAMPP

###### 1. Installation:

Il faut tout d'abord s'assurer d'avoir **XAMPP** installé sur la machine.  

Si ce n'est pas le cas, le télécharger ici : [https://www.apachefriends.org/fr/index.html](https://www.apachefriends.org/fr/index.html)  

Télécharger la dernière version correspondant à votre OS.  

Lors de l'installation, il faut s'assurer que **Apache**, **MySQL** et **PHP** sont cochés pour l'installation.

---

###### 2. Utilisation de l'application

**Une fois XAMPP installé :**

* Exécuter le programme **XAMPP Control Panel** en tant qu'administrateur.  
* Cliquer sur **"Explorer"** (à droite de la fenêtre).  
* Ouvrir le dossier **htdocs**.  
* Supprimer son contenu (ou le sauvegarder si nécessaire).  
* Copier **le dossier de votre site** dedans (par ex. `sae105`).  
* Revenir sur le panneau de contrôle XAMPP.  
* Lancer le module **Apache**.  
* Lancer le module **MySQL** (si nécessaire pour des fonctionnalités futures).  

---

###### 3. Vérification du bon fonctionnement

**Pour vérifier que le site fonctionne sur votre machine :**

* Ouvrir un navigateur web.  
* Mettre l'URL : [http://localhost/](http://localhost/)  
* Vérifier que le site s’affiche correctement.  

**Pour vérifier que le site fonctionne sur une machine sur le même réseau :**

**Sur la machine où XAMPP est installé :**  
* Ouvrir l’invite de commande.  
* Taper : `ipconfig` (Windows) ou `ifconfig` (Mac/Linux).  
* Récupérer l’adresse **IPv4**.

**Sur la machine où vous voulez ouvrir le site :**  
* Dans la barre d’adresse du navigateur, saisir cette adresse IP (exemple : `192.168.1.77`).  
* Vérifier que le site fonctionne correctement.  

Le site est alors hébergé sur un serveur local accessible sur le réseau.

---

##### Informations sur le projet

**Nom du projet :** Ta passion en images  
**SAÉ :** 1.05 – Produire un site web  
**Promotion :** MMI1 – 2025/2026  

**Équipe enseignante :**  
- Philippe Gambette (Développement Web)  
- Matthieu Berthet (Hébergement)  
- Gaëlle Charpentier (Intégration)  

**Objectif :**  
Créer une page web décrivant une passion en images et textes, avec un site **one-page**, responsive (>1024px), et respectant les contraintes d’accessibilité, droits d’auteur et Opquast.

---

##### Fonctionnalités principales

* Site **contributif** : ajout de sections via formulaire avec prévisualisation.  
* **Zoom** sur chaque image avec sources cliquables.  
* **Mentions légales** accessibles via pied de page.  
* **Conformité Opquast** : labels de formulaires, textes alternatifs, liens clairs et lisibles.  
* Chargement des contenus via `data.js` pour ajout automatique de sections.  

---

##### Arborescence du site

sae105/
│
├─ index.html
├─ data.js
├─ script.js
├─ style.css
├─ README.md
├─ images/
│ ├─ Oshinoko/
│ ├─ Bloom/
│ ├─ Jujutsu Kaisen/
│ ├─ Dr Stone/
│ └─ ...
├─ assets/
│ └─ favicon.ico
└─ .htaccess  

##### Auteurs

Fabien Chen
Promotion : MMI1 – 2025-2026