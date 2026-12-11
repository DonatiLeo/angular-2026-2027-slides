---
theme: default
title: Introduction à Angular, NodeJS, Express, MongoDB, Cloud
colorSchema: dark
aspectRatio: 16/9
canvasWidth: 960
highlighter: shiki
fonts:
  sans: Arial, Helvetica, sans-serif
  mono: Courier New, ui-monospace, monospace
drawings:
  persist: false
layout: cover
---
# Introduction à Angular, NodeJS, Express, MongoDB, Cloud

Michel Buffa, Septembre 2025

---
layout: section
---

# Partie 1- Introduction

---

# Introduction

- Qu’est ce qu’Angular ?
- Créer sa première application en mode CLI
- Styler les composants avec Angular Material

---
layout: section
---

# Qu’est-ce qu’Angular ?

---

# Qu’est-ce que Angular ?

![Slide 5](./assets/image2.png)

![Slide 5](./assets/image5.png)

- Angular est un **framework** front-end pour créer des single page WebApps basés sur des WebComponents
  - VueJS et React sont des “gestionnaires de vues…”
- Contrairement à React et VueJS il propose déjà tous les modules “additionnels” classiques de React et Vue (router, gestionnaire d’états centralisés, tests, gestionnaire de modules etc.)
- Angular n’est pas AngularJS !
- Comme Vue et React il est cross platform et permet de développer des Progressive Web Apps (PWAs)
- Mais le standard pour la cross compilation native est React Native...

---

# Points forts

- Utilise les [WebComponents](https://docs.google.com/presentation/d/1fCJzYgXllRxudr0aW53L7ltDZMLFVprWFTLsN8HWW8I/edit?usp=sharing)
- Basé sur TypeScript (typé) (mais les autres peuvent aussi utiliser TS)
- Excellent support PWA
- CLI propose des commandes pour générer des templates de code (composant, service, module)
  - MÉFIANCE ! Quand on a besoin de cela c’est souvent que le framework est compliqué, syndrome JavaEE !
- Développement rapide, templates puissants
- Modularisation naturelle
- Populaire sur Sophia-Antipolis, voir [indeed.com](https://fr.indeed.com/emplois?q=angular&l=Nice+%2806%29) par exemple!
- Adapté aux développeurs aimant les langages typés, Java en particulier (annotations de code, plein de code redondant et inutile etc.)

---

# Points faibles

- Lourd (temps de build, nb de lignes de codes générées), code redondant...
- Loin derrière React en termes de popularité, notamment aux USA
- Dur à debugguer (ex: oubli d’importation d’un module génère des erreurs très difficiles à interpréter)
  - Amélioration avec Angular 20 ? 
Disponibilité récente d’une extension de navigateur pour debugger!
- TypeScript (ne plait pas aux purs développeurs JavaScript aimant la programmation fonctionnelle)
- Ne s’est pas imposé comme solution native ou même pour mobiles
  - Aucune killer app connue, contrairement à React...

---

# Basé sur le concept de composants

![Slide 8](./assets/image11.png)

- Une application Angular est une architecture de composants
- Chaque composant est une boîte noire qui propose des fonctionnalités
- Exemples :
  - un composant “Liste de tâches à effectuer”,
  - un composant “Tâche “ pour décrire une Tâche, qui a pour composant parent le précédent,
  - un composant “Détail d’une tâche” qui donne une vue détaillée d’une tâche,
  - etc.
- On a une hiérarchie de composants :
  - Un composant “Root”, souvent appelé `<App>`
  - Des composants parents (i.e ListeDeTaches), et des composants enfants (i.e Tache)
- Un composant : trois parties distinctes (quatre si on ajoute les tests)

---

# TypeScript

![Slide 9](./assets/image1.png)

- Créé par Microsoft (Office 365 est en TypeScript/React)
  - Remarque amusante : Angular c’est aussi une core team employée par MS
- Ne peut s’exécuter dans le navigateur
- Compilé en JavaScript par Angular pour fonctionner dans le navigateur
- Pose des problèmes de debug...

---

# Aujourd’hui : Angular 22 (Septembre 2026)

On a à peu près une nouvelle version par an… parfois les ajouts sont invisibles (mise à jour du compilateur, etc.), parfois importantes. Exemples...
Angular 22 :
- **Signal Forms stables** : la gestion et la validation des formulaires deviennent directes et intuitives grâce aux signaux, sans code complexe.
- **Performance par défaut** (OnPush) : la page ne rafraîchit que les éléments modifiés, rendant les composants rapides sans effort d'optimisation.
- **Gestion d'API simplifiée** (Resource) : récupérer des données distantes et gérer les états de chargement ou d'erreur se fait désormais nativement et en quelques lignes.
- Support MCP expérimental, support pour assistants IA accru.

---

# Nouveautés Angular 18 -22

- [Détails des nouveautés d’Angular 18](https://www.kellton.com/kellton-tech-blog/angular-18-new-features)
- [Détails des nouveautés d’Angular 19](https://youtu.be/JvkX2_46gUY)
- [Détails des nouveautés d’Angular 20](https://www.youtube.com/watch?v=9G350SgCYlQ)
- [Détails des nouveautés d’Angular 21](https://www.youtube.com/watch?v=DDAHORVzQ5g)
- [Détails des nouveautés d’Angular 22](https://www.youtube.com/watch?v=h5OJUSS_8IA)

---

# Les “modules”...

- Partie importante du découpage d’une application… on verra plus tard comment créer nous-mêmes des librairies et modules chargeables dynamiquement…
- Nombreux modules standards (pour les formulaires, pour Ajax, pour le scrolling, pour angular material etc.)
- Il faut connaître les modules principaux
- Chaque composant déclare les modules utilisés (composants *standalone*)
- Un module peut utiliser d’autres modules…
- On a donc une hiérarchie de composants, mais aussi de modules (!)
  - Ni VueJS ni React n’ont cette approche...

---
layout: section
---

# Créer sa première application en mode CLI

---

# De quoi a-t-on besoin ?

- [NodeJS](https://nodejs.org) et [npm](https://www.npmjs.com/)à jour (installez à partir du site officiel)
- Un bon éditeur de code source (recommandé : Visual Studio Code (avec copilot) ou WebStorm ou équivalent), installez les extensions proposées pour Angular,
- SAVOIR QU’ON NE DÉVELOPPE PAS UNE APPLI SANS AVOIR TOUT LE TEMPS LE DEBUGGER DU NAVIGATEUR OUVERT
  - **ctrl-shift-i** sous windows ou F12
  - **command-option-i** sous Mac
- ET L’OPTION “disable cache when devtools open” ACTIVÉE !
- Savoir utiliser les devtools (console, network, debugger, inspecter les éléments, etc.)
- Bookmarquer les sites [https://angular.dev](https://angular.dev), [https://cli.angular.dev/](https://cli.angular.io/) et [https://material.angular.io/](https://material.angular.io/)

---

![Slide 15](./assets/image3.png)

---

# Attention : ne pas prendre la toute dernière version de NodeJS

- Je conseille une version stable : prendre celle suggérée sur le site [https://nodejs.org/en/download](https://nodejs.org/en/download) (le 2/09/2026 : 24.20.0 (LTS))
- Si vous êtes sur Mac avec Brew, le gestionnaire de version de node appelé nvm est super pratique !
```bash
brew install nvm && mkdir -p ~/.nvm
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
echo '[ -s "/opt/homebrew/opt/nvm/nvm.sh" ] && . "/opt/homebrew/opt/nvm/nvm.sh"' >> ~/.zshrc
source ~/.zshrc

# installer et utiliser Node 24 (ex.)
nvm install 24
nvm use 24
node -v
```

---

# Allez ! Au travail !

- Installez angular CLI (en super utilisateur):
```bash
npm install -g @angular/cli
Ajouter @22 à la fin pour forcer la version si besoin
```
  - Note: Être en mode admin ou sudo
  - Répondre aux questions en appuyant sur ENTRÉE (default)
  - Vérifiez la version avec **ng version**
**(vous devriez être en 20)**
- Créer un premier projet (**pas** en su !) dans le répertoire cloné de guthub
```bash
ng new assignment-app (pas en admin)SI ERREUR VOIR SLIDE SUIVANT
```
- Ouvrir Visual Studio sur le répertoire créé
- La suite se passe en live coding… on regarde dans un premier temps ce qui a été généré...

![Slide 17](./assets/image20.png)

---

# Et les assistants IA ?

- C’est quoi cette question lors de la création du projet ?

![Slide 18](./assets/image16.png)

---

# Et les assistants IA ?

- **ANGULAR TRES BIEN SUPPORTE :** [https://angular.dev/ai/develop-with-ai](https://angular.dev/ai/develop-with-ai)
  - **Instructions qu’on retrouve dans le projet dans** **.github/copilot-instructions.md**
- Bolt.new, Copilot, Copilot Agent, Claude Code, Windsurf, Cursor, etc. connaissent bien Angular !
- Ils pourront éventuellement vous aider à générer un projet “bootstrap” ou à créer à votre place certaines parties d’un projet.
- Attention aux “trous noirs” de l’IA si vous espérez générer des projets entiers sans écrire du code !
- Je vous conseille dans un premier temps, de suivre ce qui vous est proposé dans ce cours, pour avoir une idée de “comment Angular fonctionne”, ensuite, une fois que vous aurez compris, vous pourrez vous “doper à l’IA”
- Notez que créer un projet entier à partir de prompts est mortellement ennuyeux et demande beaucoup de patience + de l’expertise que vous n’avez pas si vous débutez en Angular.

---

# Si erreurs lors de la création

- Une erreur classique est que **vous devez supprimer le contenu du dossier $HOME/.npm**
- En sudo ou en admin : supprimez le contenu de $HOME/.npm
- Recommencez la création du projet
- Sinon : copiez/collez l’erreur dans chatGPT !

---

# Exécuter le projet !

![Slide 21](./assets/image18.png)

Dans Visual Studio :
- Activer l’auto-save,
- Lancez les commandes dans les Terminaux !
- Pour lancer : **npm i** puis **ng serve**
- N’utilisez pas powershell mais git bash par exemple
- Si **ng serve** sort une erreur essayer 
**ng serve --host 0.0.0.0**

---

# Ouvrez le projet !

![Slide 22](./assets/image8.png)

Dans le browser :
- Ouvrez le lien indiqué ([http://localhost:4200/](http://localhost:4200/))
- Cliquez sur les boutons, regardez !
- Modifiez du code par exemple dans **src/app/app.html** et vérifiez que la page se recharge

---

# Ajouter le projet sur github

Le plus simple :
- Allez sur votre compte github et ajoutez un nouveau repository. Dans mon cas : [https://github.com/micbuffa/AngularFrontEndESATIC2025_2026](https://github.com/micbuffa/AngularFrontEndESATIC2025_2026)
- Laissez toutes les options par défaut
- Github vous affiche plusieurs options, choisissez celle qui consiste à importer un dossier existant (copiez les trois lignes de code, ouvrez un second terminal dans VSCode et faites cd dans le dossier du projet. Collez et exécutez les lignes copiées)
- Faites **git add .** puis **git commit -m ’first commit’** puis **git push** pour pousser votre projet sur GitHub.

---

# Lien GitHub vers le projet fait en classe

M1 MIAGE 2025_2026 : [https://github.com/micbuffa/ExemplesAngularM1Miage.git](https://github.com/micbuffa/ExemplesAngularM1Miage.git)
Faire **git clone** de ce repo, puis **npm i**, puis **ng serve**
Plus tard, juste **git pull** et **ng serve**

---

# Signal

- Un Signal est une enveloppe autour d’une valeur pour que cette valeur devienne **observable** : des abonnés (*consumers*) vont être notifiés chaque fois que cette valeur change
- Signal writable : const nom = signal(“Leo”)
  - on y accède en lecture par son accesseur (getter) : console.log(‘le nom est ‘ + nom())
  - on modifie sa valeur par son mutateur (setter) : nom.set(“Michel”)
  - on peut utiliser la méthode update() en lui passant une expression lambda
nom.update( (value)  => value.toUpperCase() )
- Signal readonly
  - permet de s’assurer que certaines classes n’ont pas le droit de modifier la valeur
  - asReadOnly() produit une version ReadOnly d’un signal Writable

---

# Signal calculé

- Un **Computed Signal** est un Signal readonly qui dérive sa valeur à partir d’autres signaux
val nomMajuscule: Signal`<string>` = computed ( () => nom.toUpperCase() )
- Un Signal calculé est évalué de façon paresseuse et son état est mémorisé en cache

---

# Pourquoi utiliser un Signal ?

- Sert à enregistrer une partie de l’état d’un composant
- Seuls les composants qui dépendent de cet état vont être automatiquement recalculés, recompilés et affichés
  - soit directement
  - soit via un Signal Computed
- Avant Angular utilisait la bilbliothèque [Zone.js](http://zone.js) qui permettait d’intercepter tout ce qui est asynchrone pour savoir quand une tâche se termine et détecter les changements
  - coûteux en terme de performance
  - débogage difficile
  - API modernes incompatibles avec [Zone.js](http://zone.je)
  - taille du bundle
- Angular 21 devient ***zoneless***

---

# Quand utiliser un Signal ?

- Grâce aux Signals, Angular connaît statiquement le graphe des dépendances lors de l’exécution.
  - seulement les consommateurs sont notifiés
- Mais un Signal a un coût aussi
  - objet réactif qui maintient un graphe de dépendance, notifie ses consommateurs
- Quand utiliser un Signal :
  - un attribut mérite d’être un Signal si sa valeur est MUTABLE (change avec le temps) ET que des parties du template (ou d’autres *Computed)* EN DÉPENDENT
- Quand ne pas utiliser un Signal :
  - valeurs constantes ou initialisées une seule fois
  - dépendances injectées : les services ne changent pas
  - état local ou éphémère

---

# Exemple

```ts
@Component(...)
export class ProductComponent {
  products = signal<Product[]>([]);
  isLoading = signal(false);
  searchQuery = signal('');
  filteredProducts = computed(() =>
  readonly maxResults = 50;
```

---
layout: section
---

# Styler son application avec Angular Material

---

# Angular Material et Animations, de même que les thèmes, vous permettront de styler vos applications

![Slide 31](./assets/image7.png)

![Slide 31](./assets/image4.png)

---

# Cliquer “Get started” et suivre les instructions d’installation

![Slide 32](./assets/image14.png)

---

# Étapes

- Ouvrir un nouveau terminal dans Visual Studio Code
- Dans le répertoire du projet, installer Angular Material et Animations:
```bash
ng add @angular/material
```
  - Répondre aux questions en appuyant sur ENTRÉE (default)
- Vérifier dans le fichier **package.json** que les dépendances sont bien là.

```json
"private": true,
"dependencies":
    "@angular/animations": "^17.0.0",
    "@angular/cdk": ^17.0.1",
    "@angular/common": "^17.0.0",
    "@angular/compiler": "^17.0.0",
    "@angular/core": "^17.0.0",
    "@angular/forms": "^17.0.0",
    "@angular/material": "^17.0.1",
    "@angular/platform-browser": "^17.0.0",
    "@angular/platform-browser-dynamic': "^17.0.0",
    "@angular/router": "^17.0.0",
    "rxjs'': "~7.8.0",
    "tslib': "^2.3.0"
    "zone.js': "~0.14.2"
```

---

# Thèmes ?

Parmi les questions posées auxquelles vous avez répondu par ENTRÉE, il y avait le thème graphique choisi… vous pourrez en tester d’autres par la suite. La documentation est dans la page Get Started :

![Slide 34](./assets/image15.png)

---

# Angular Material : types de composants

- Formulaires et input fields
- Navigation
- Layout
- Boutons et indicateurs
- Popups et Modals (dialogues bloquants)
- Tables
- Etc.
- Prenez le temps de visiter et tester : [https://material.angular.dev/components/categories](https://material.angular.dev/components/categories)

![Slide 35](./assets/image13.png)

---

# Création d’un premier composant stylé

Etape 1 : ajouter **MatButtonModule** dans le composant src/app/app.ts

```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
export class App {
  protected readonly title = signal('assignment-app');
}
```

---

# Création d’un premier composant stylé

Étape 2 : effacer le contenu du template HTML du composant “root” **src/app/app.html** et mettre ceci à l’intérieur :
```html
<H1>Hello World</H1>

<button mat-button>Click</button>
```
**Regardez le résultat, cliquez le bouton, vous devez voir une animation. Si ce n’est pas le cas,** **relancez** **ng serve** **ou** **ng serve --host 0.0.0.0**

---

# Création d’un premier composant stylé

Étape 3 : allez sur la page d’exemple des boutons sur le site material.angular.dev et copiez-collez le code HTML de l’exemple dans le template du composant app.html
Faites de même avec la partie CSS, copiez-là dans app.css
Testez !

![Slide 38](./assets/image10.png)

---

# Mais, ça marche ou bien ça ne marche pas ???

Vous avez bien regardé les erreurs dans le terminal de compilation ?
Dans la console du navigateur ?
Que s’est-il passé ?
Exercice : faire marcher l’exemple pour qu’il ressemble à ce qui est sur la droite et qu’il n’y ait plus de messages d’erreurs.
Angular est TRÈS CAPRICIEUX. Parfois il faut relancer “**ng serve**” pour que ça compile. Oublier des modules casse souvent la recompilation à chaud.

![Slide 39](./assets/image12.png)

---

# Et oui ! il faut importer et déclarer les modules dans le composant app.ts

```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider'
@Component({
  selector: 'app-root',
  imports: RouterOutlet, MatButtonModule, MatIconModule, MatDividerModule,
  templateUrl: './app.html',
  styleUrl: './app.css'
}1
export class App {
  protected readonly title = signal('assignment-app');
```

---

# Toujours utile, le Angular Wiki

![Slide 41](./assets/image22.png)

Ici par exemple, [la page qui donne la liste de toutes les ic](https://www.angularjswiki.com/angular/angular-material-icons-list-mat-icon-list/)[ô](https://www.angularjswiki.com/angular/angular-material-icons-list-mat-icon-list/)[nes](https://www.angularjswiki.com/angular/angular-material-icons-list-mat-icon-list/) avec le tag HTML à utiliser :

---
layout: section
---

# Partie 2 - Création de composants

---

# Ce que l’on va voir dans cette section

- Création de composants avec CLI
- Directives
- Styling
- Data Binding
- Transmission de données d’un composant à un autre

---

# Première partie : live coding

Création d’un composant
Afficher le composant dans un composant parent
Utiliser “l’interpolation” pour afficher les données de variables TypeScript dans un template : MVC -> MVVM (Model-View-View-Model c’est-à-dire le MVC quand on a pas besoin de le faire! C’est le “binding” automatique entre variables et vue)

---

# Création d’un composant avec CLI

Dans un terminal (typiquement dans VS Code),
Dans le répertoire racine du projet :
```html
ng generate component <nom-du-composant>, peut-être abrégé par ng g c <nom-du-composant>
```
- Si on ne veut pas générer le fichier servant aux tests unitaires, la commande recommandée est donc : 
**ng g c --skip-tests `<nom-du-composant>`**
```bash
EXECUTEZ DONC : 
ng g c --skip-tests assignments
```

---

# Création d’un composant avec CLI

![Slide 46](./assets/image25.png)

```ts
import { Component } from '@angular/core';
@Component({
  selector: 'app-assignments',
  imports: [],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css'
export class Assignments {
}
```

---

# Import du composant Assignments dans le composant App

```ts
              App
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-root',
            Assignmentsl,
  templateUrl: './app.html',
  styleUrl: './app.css'
export class App
  prof:string = "Michel Buffa";
```

---

# Afficher le composant dans le composant App

App est le composant “root” par défaut, c’est lui qui est affiché (voir app.ts et index.html ci-dessous)

```html
      <title>AssignmentApp</ti
      <base href="/">
      <meta name="viewport" co
    <link rel="icon" type="i
      <link href="https://font
      <link href=ihttps://font
</head>
<body>
      <app-root></app-root>
</body>
</html>
```

```ts
              App
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-root',
            Assignmentsl,
  templateUrl: './app.html',
  styleUrl: './app.css'
export class App
  prof:string = "Michel Buffa";
```

---

# On va donc modifier le template de App

… et ajouter le sélecteur de Assignments (i.e un custom HTML Element, c’est un WebComponent) dans le template de App

```ts
import { Component } from '@angular/core';
@Component({
  selector: 'app-assignments',
  imports: [],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css'
export class Assignments {
}
```

```html
<H1>Hello {{title()}}</H1>
<h2>Prof:{{prof}}</h2>
<app-assignments></app-assignments>
```

---

# Et voir ce que cela donne….

![Slide 50](./assets/image29.png)

---

# MVC / Interpolation ajout d’une propriété et affichage dans le template - sans Signal

Ajouter dans assignments.ts :
```ts
export class Assignments{
 titre = "Mon application sur les Assignments !"
}
```
Et dans le template assignments.html :
```html
<p>Titre = {{titre}}</p>
```

![Slide 51](./assets/image17.png)

---

# MVC / Interpolation ajout d’une propriété et affichage dans le template - avec Signal

Ajouter dans assignments.ts :
```ts
export class Assignments{
 protected readonly titre = signal("Mon application sur les Assignments !")
}
```
Et dans le template assignments.html :
```html
<p>Titre = {{titre()}}</p>
```

![Slide 52](./assets/image17.png)

---

# Allons un peu plus loin...

- **Utiliser** **@for** **pour** **a****fficher des listes / collections**
- **Utiliser** **@if** **pour de l’affichage conditionnel de données**
- Compléter l’utilisation de **@if** avec l’utilisation de @else
- Ce sont des… “directives” que l’on va utiliser dans les fichiers de template HTML des composants.
- Il existe des outils pour transformer du vieux code angular utilisant les anciennes directives *ngIf et *ngFor vers la syntaxe utilisée par Angular >= 17
  - Voir [cette vidéo](https://www.youtube.com/watch?v=9G350SgCYlQ).

---

# Que sont les directives ?

Il y en a de trois sortes :
- **Structurelles** : elles manipulent le DOM en ajoutant ou en déplaçant des éléments (i.e **@for** ou **@if**)
- **Attributs** : elles changent l’apparence ou le comportement des composants
- **Composant** : ce sont des directives avec un template

---

# @for

```ts
@Component({
  selector: 'app-assignments',
  templateUrl: './assignments.html',
  styleUrl: './assignments.css',
export class Assignments {
  assignments = signal([
        nom: 'Devoir de Maths',
        rendu: false,
        nom: 'Devoir de Physique',
        dateDeRendu: new Date('2026-03-15'),
        rendu: true
        nom: iDevoir de Chimie',
        dateDeRendu: new Date('2026-04-10'),
        rendu: false
  ]);
```

On a une propriété du composant qui est iterable (ex: un tableau)

---

# @for : Le control-flow est intégré dans le template !

```html
<h2>{{ titre() }}</h2>
<mat-divider></mat-divider>
@for(assignment of assignments(); track assignment.nom) {
  <div>
      <h3>{{ assignment.nom }}</h3>
      <p>{{ assignment.dateDeRendu| date: 'shortDate' }}</p>
      <p>Rendu : {{ assignment.rendu ? 'Oui' : 'Non' }}</p>
  </div>
```

```ts
@Component({
  selector: 'app-assignments',
  imports: [DatePipe, MatDividerModule],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css'
})
export class Assignments {
  title = 'Assignments Component!';
  assignments = [{
      nom: 'Angular Project',
      dateDeRendu: '2024-12-31',
      soumis: false
  {
    nom: 'TypeScript Basics',
    dateDeRendu: '2024-11-15',
      soumis: true
  ı1:
```

---

# RECOMMANDÉ: @if et @else (Angular >= 17)

```html
      <H2>Le titre du composant est : {{titrer}</H2>
OUAWN @for (assignment of assignments; track assignment.nom) {
          @if (assignment.rendu) {
              <p>
                Le devoir {assignment.nom>r a été rendu le {assignment.
                dateDeRendu | date:idd/MM/yyyy'}}.
              </p>
          @else {
              <p>
                Le devoir {{assignment.nom}} doit être rendu le {{assignment.
                dateDeRendu | date: 'dd/MM/yyyy'}}.
              </p>
```

---
layout: section
---

# Partie 3 - styling CSS conditionnel

---

# Ce que l’on va voir

Styler des éléments avec la directive **[style.css_prop_name]**, par exemple **[style.color]**
Styler des éléments avec la directive **[class.nom_classe]**
Styler des éléments avec nos propres directives custom

---

# Exemple avec [style.color]

Utilisées avec Attention à l’utilisation des simples et double quotes !
Live coding ! On veut les assignments soumis en vert, les autres en rouge...

```html
<h2>{{ titre() }}</h2>
<mat-divider></mat-divider>
@for(assignment of assignments(); track assignment.nom) {
    <div [style.color]='assignment.rendu ? 'green' : 'red'''>
        @if(assignment.rendu) {
              <p>Le devoir {{ assignment.nom }} a été rendu le {{ assignment.
              dateDeRendu | date:idd/MM/yyyy' }}</p>
        } @else {
              <p>Le devoir {{ assignment.nom }} doit être rendu le {{ assignment.
              dateDeRendu | date: 'dd/MM/yyyy' }}</p>
    </div>
```

---

# Styling CSS avec une expression

```html
<div [style.color]="assignment.rendu ? 'green' : 'red'">
```
Parfois il faut arrêter ng serve et relancer (Grrrrrrr !)
On aurait pu écrire aussi :
```html
<div [style.color]="getColor(assignment)">
```
et dans le fichier `assignments.ts`
```ts
 getColor(assignment: { rendu: boolean }) {
   return assignment.rendu ? 'green' : 'red';
 }
```

---

# Classes CSS

![Slide 62](./assets/image32.png)

Permet d’ajouter dynamiquement une classe CSS à un élément…
On va créer dans le fichier **assignments.css** deux classes CSS “rendu” et “nonRendu” :

---

# Affectation d’une ou plusieurs classes CSS

Et on modifie le template du composant :
```html
<div [class.rendu]="assignment.rendu"
     [class.nonRendu]="!assignment.rendu">
```
Exercice : VÉRIFIER AVEC DEVTOOLS QUE LES CLASSES CSS SONT BIEN ASSIGNÉES !

---

# Style ou Classe ?

Réponse classique : **class** si on doit modifier plusieurs propriétés CSS d’un coup :-)

---

# Directives custom

Il est possible de créer ses propres directives et simplement les ajouter au code HTML du template.
Pourquoi ne pas utiliser uniquement les directives standards ?
Très pratique quand on veut styler le même type d’éléments dans plusieurs composants différents.
Rend le code plus modulaire et maintenable.
Si on met à jour juste le code de la directive, tout le projet est impacté.

---

# Exemple typique : créer un directory “shared”

Dans **src/app/shared** c’est là que vous mettrez vos librairies, modules et directives custom !
Exemple de création d’une directive “rendu” (une fois qu’on est dans ce répertoire)
```bash
cd src/app/
mkdir shared (ou mdir si sous Windows)
cd shared
ng g d --skip-tests rendu
```

---

# Exemple typique : créer un directory “shared”

```ts
import { Directive } from '@angular/core';
@irective({
  selector: '[appRendu]'
export class Rendu {
  constructor() { }
}
```

---

# On écrit un peu de code, notez le sélecteur !

```ts
import { Directive, ElementRef } from '@angular/core';
@Directive({
  selector: '[appRendu]'
})
export class Rendu {
  constructor(el: ElementRef) {
      const n = el.nativeElement;
        n.style.color = "green";
        n.style.border = "2px solid green";
```

---

# Nouvelle version du template assignments.html

```html
@if(assignment.rendu) {
      <p appRendu>
            a été rendu par l'étudiant.
      </р>
} @lse {
      <p appNonRendu>'
            {{assignment.dateDeRendu | date:'d/MM/YYYY' }},
            n'a pas encore été rendu.
      </p>
}
```

---

# Penser à importer la directive dans le composant assignments.ts

```ts
      import { Component } from '@angular/core';
      import { DatePipe } from '@angular/common';
      import { NonRendu } from '../../shared/nonrendu';
      @Component({
        selector: 'app-assignments',
        templateUrl: './assignments.html',
        styleUrl: './assignments.css'
export class Assignments {
```

---
layout: section
---

# Partie 4 - data binding et Formulaires

---

# On va étudier...

Création de formulaire avec Angular Material
Binding de propriétés (MVC/MVVM)
Binding d’événements (relié)
La puissance du binding bi-directionnel
(puissant mais moins performant que l’approche React où il n’y a PAS de binding bi-directionnel)

---

# Binding d’attributs

On fera cela à l’aide des crochets [ ]
Par exemple **[style.color]**
Autre exemple avec un attribut HTML : **[disabled]**
Binding = évaluation...

![Slide 73](./assets/image39.png)

---

# Binding d’évenements et de signaux (on verra plus tard)

![Slide 74](./assets/image26.png)

On fera cela à l’aide des crochets parenthèses ( )
Par exemple
```ts
(click)
(keyup)
```
- etc.

---

# Binding bi-directionnel (utile pour formulaires simples)

On fera cela à l’aide des crochets et des 
parenthèses [( )]
- Ex : variable affichée dans un
input field,
- Si elle est affichée ailleurs, et bien
si on modifie sa valeur en tapant dans
le **champ** de saisie, on modifie la
variable “bindée” mais aussi les autres
vues…
- Typiquement : **[(****ngModel****)]=”assignment.nom”;**

![Slide 75](./assets/image31.png)

---

# PIEGE PREMIER RAPPEL : T’AS PAS IMPORTÉ LE MODULE FORM !

Oui, oui, quand on utilise des formulaires, il faut importer le **FormsModule**
Sinon on a des erreurs de l’espace ! Déjà que….
Et si on fait un formulaire avec Angular Material, penser à importer les modules pour les éléments qu’on va utiliser !
Sinon on a des erreurs de l’espace ! Déjà que….

---

# Donc, on va importer les modules nécessaires

```ts
import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Rendu } from '../../shared/rendu';
import { NonRendu } from '../../shared/nonrendu';
import { MatButton } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-assignments',
    MatFormFieldModulel,
  templateUrl: './assignments.html',
  styleUrl: './assignments.css'
export class Assignments implements OnInit {
```

Dans le composant qui en a besoin : ici **assignments.ts**

---

# Comment connaître les modules nécessaires ?

Lire la doc Angular ! Regarder le code des exemples !
Pour angular Material, regarder n’importe quel exemple en ligne sur le site Angular Material, et regarder le fichier `material-module.ts`
Par exemple, [regardez celui-ci](https://stackblitz.com/angular/mabqpaapveb?file=src%2Fapp%2Fmaterial-module.ts).

---

# Bon, alors, ce formulaire ?

On va ajouter un formulaire d’ajout d’assignment dans le template de **assignments.html**, il contiendra un seul bouton pour le moment :

![Slide 79](./assets/image30.png)

---

# Bon, alors, ce formulaire ?

On va ajouter un formulaire d’ajout d’Assignment dans le template de **assignments.html**, il contiendra un seul bouton pour le moment :

![Slide 80](./assets/image30.png)

Variable qui fait référence à l’élément HTML form

```html
<h2>Ajout d'un assignment</h2>
<form ngForm #assignmentForm>
      <button mat-stroked-button color="primary">
        Ajouter un devoir
      <button>
<form>
```

---

# Rendons le bouton “disabled” à la demande (binding)

On va l’afficher “disabled” et au bout de deux secondes il sera “enabled”.
On va ,dans le composant Assignments
- Créer une variable Signal **ajoutActive** qui sera false au début
- Dire que la classe implémente l’interface OnInit (qu’il faut importer) qui impose l’existence d’un *initialiseur* appelé ngInit() appelé à la création.
- On va par exemple ajouter un **setTimeOut** qui va l’activer au bout de deux secondes, dans **ngInit(...)**
- On binde l’attribut HTML **disabled** sur le Signal **ajoutActive**
Live coding !

---

# ANGULAR 21/22:

```ts
import { Component, OnInit, signal } from '@angular/core';

assignments = signal([...
ngOnInit(): void {
   console.log("ngOnInit appelé !!!");
   // appelées à l'initialisation du composant
   // avant de faire l'affichage, on peut faire des traitements pour
   // préparer les données etc.

   // Pour le moment, je m'en sers pour montre l'aspect 
"réactif" d'Angular :
   // après 3 secondes on va rendre le bouton enabled
   setTimeout(() => {
     this.ajoutActive.set(true);
     console.log("Bouton d'ajout activé !!!");
   }, 3000);
```

```ts
// et on va ajouter un devoir après 5 secondes
   setTimeout(() => {
     this.assignments.update(list => [
       ...list,
       {
         nom: "NOUVEAU DEVOIR pour montrer la réactivité d'Angular !!!",
         dateDeRendu: "2026-04-30",
         rendu : false
       }
     ]);
     console.log('Nouveau devoir ajouté !!!');
   }, 5000);
```

---

# Allez, on y va (et on teste !)

Dans assignments.ts

```ts
export class Assignments implements OnInit {
  protected ajoutActive = signal(false);
  ngOnInit(): void {
    console.log('Assignments est initialisé');
      setTimeout(() => {
        console.log('Je simule ggchose qui prend du temps...');
        this.ajoutActive.set(true);
        console.log('Fini : le bouton sera visible');
      }, 3000) ;
```

---

# On gère l'événement (submit) sur le form

```html
<form ngForm (submit)="onSubmit($event)" #assignmentForm>

<button
       mat-stroked-button
       color="primary"
       [disabled]="!ajoutActive()"
>

```
Et dans assignments.component.ts :
```ts
 onSubmit(event:any) {
   console.log(event);
//event.preventDefault();
 }
```

---

# Ajout d’un input field pour le nom du devoir à ajouter

```html
<form ngForm #assignmentForm class=”form”>
   <mat-form-field>
       <input matInput>
   </mat-form-field>

```
Mais comme ce n’est pas super beau (testez !) 
...on va rajouter une classe CSS pour le formulaire **`<form class=”form”...>`**
```css
.form {
   display:flex;
   flex-direction: column;
   margin:5px;
}
```

---

# PAS BON ! On pourrait passer le nom lors de la soumission (template / logique)

```html
<form ngForm #assignmentForm class="form"
      (submit)="onSubmit(nomAssignment.value)">
   <mat-form-field>
       <input matInput #nomAssignment>
   </mat-form-field>

   <button
       mat-stroked-button
       color="primary"
   >
```

![Slide 86](./assets/image41.png)

---

# Autre solution (recommandée): utiliser le binding bi-directionnel [( )]

```html
(submit)='onSubmit()">
<mat-form-field>
      <input matInput placeholder="Nom du devoir"
        [(ngModel)]=inomDevoir"
      name=inom"
>
</mat-form-field>
<p>Nom du Devoir: {{ nomDevoir() }}</p>
```

Obligatoire

Ne pas oublier de déclarer le Signal nomDevoir dans le fichier TypeScript :

![Slide 87](./assets/image47.png)

![Slide 87](./assets/image56.png)

---

# Bon, on le fait cet ajout ?

Bonne pratique : créer un “modèle” pour l’objet à ajouter…
A FAIRE : créer un fichier **src/app/assignments/assignment.model.ts**

```ts
export class Assignment {
  nom!:string;
  dateDeRendu!:Date;
  rendu!: boolean;
```

---

# Pour le choix de la date, on va s’inspirer du code source du premier exemple du DatePicker de Angular Material

Exemple à regarder : [https://material.angular.io/components/datepicker/overview](https://material.angular.io/components/datepicker/overview)

![Slide 89](./assets/image60.png)

Copier coller cet exemple dans le formulaire
Ajouter les modules manquants dans app.module.ts (cf transparent suivant)

---

# Plusieurs étapes sont nécessaires...

```html
                aujor
                TS assignments.cu
<form ngForm (submit)="onSubmit()" #assignmentForm>
  <mat-form-field>
            placeholder="Nom du devoir" required>
  </mat-form-field>
  <mat-form-field appearance="fill">
    <input matInput [matDatepicker]="picker"
            placeholder="Date de rendu"
            [(ngModel)]="dateDeRendu" name="date" required
    >
    <mat-datepicker #picker></mat-datepicker>
  </mat-form-field>
                Il va falloir importer les
  <button mat-stroked-button
                modules nécessaires!
          color="primary"
        [disabled]="!ajoutActive" +
  > ajouter la propriété
    Ajouter un devoir dateDeRendu au fichier .ts
  </button>
</form>
```

```ts
import { MatInputModule } from '@angular/material/input';
import
import { MatNativeDateModule } from '@angular/material/core';
import
import { RenduDirective } from './shared/rendu.directive'
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations:
    AppComponent,
    AssignmentsComponent,
    RenduDirective
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule, MatIconModule, MatDividerModule,
    MatInputModule, MatFormFieldModule,
    MatDatepickerModule, MatNativeDateModule,
    ГОт oaute,
```

```ts
onSubmit() {
  const newAssignment = 1
    nom: this.nomDevoir(),
    rendu: false
  };
```

![Slide 90](./assets/image67.png)

![Slide 90](./assets/image51.png)

---

# Astuce pour remettre à zéro le formulaire

Dans le template :

![Slide 91](./assets/image59.png)

---

# Signal Forms

- Angular 21 annonce une nouvelle façon de faire les formulaires en intégrant totalement les Signal
- [L’information est ici](https://angular.dev/essentials/signal-forms)
- Mais l’API est encore expérimentale et pourra encore évoluer

![Slide 92](./assets/image49.png)

---
layout: section
---

# Reactive Forms

---

# Reactive Forms: autre manière plus avancée de gérer les formulaires

- Les Reactive Forms sont une manière de gérer les formulaires Angular principalement dans le fichier TypeScript.
- ETAPE 1 : définir le formulaire dans le composant (fichier .ts), ici exemple avec app.ts

```ts
profileForm = new FormGroup({
 prenom: new FormControl('', Validators.required),
 nom: new FormControl('', Validators.required),
});
```

- **FormGroup** représente le formulaire complet.
- **FormControl** représente un champ.
- **Validators.required** indique qu’un champ est obligatoire.

---

# Reactive Forms (suite)

- ETAPE 2 : Relier le formulaire au HTML (ici dans app.html)

```html
<form [formGroup]="profileForm" 
 (ngSubmit)="submitProfile()"
>
 <input formControlName="prenom">
 <input formControlName="nom">
 <button type="submit">Valider</button>
</form>
```

- **[formGroup]** relie le formulaire HTML au **FormGroup**.
- **formControlName** relie chaque champ à son **FormControl**.
- **(ngSubmit)** appelle une méthode lors de la soumission.

---

# Reactive Forms (suite)

- ETAPE 3 : Lire les valeurs dans le .ts

```ts
submitProfile() {
 if (this.profileForm.valid) {
   console.log(this.profileForm.value);
 }
}
```

```ts
Le résultat ressemble à :
{
 prenom: 'Jean',
 nom: 'Dupont'
}
```

---

# Reactive Forms (suite)

- ETAPE 4 : Vérifier la validité

```ts
Propriétés testables :

this.profileForm.valid
this.profileForm.invalid
this.profileForm.controls.prenom.invalid
```

```ts
Le résultat ressemble à :
{
 prenom: 'Jean',
 nom: 'Dupont'
}
```

```html
On peut désactiver le bouton si le formulaire est invalide :
<button [disabled]="profileForm.invalid">
 Valider
</button>
```

---

# Reactive Forms (suite)

CONCLUSION :
Le HTML ne fait que représenter ce modèle et afficher ses états. C’est particulièrement utile pour les formulaires complexes, la validation et la gestion programmatique des valeurs.

FormGroup
├── FormControl prenom
└── FormControl nom

---
layout: section
---

# Partie 5 - Passage de données entre composants

---

# On va voir maintenant...

Comment créer un composant fils
Passer des données entre le composant père et le composant fils avec **Input()**
Passer des données du composant fils vers le composant parent avec **Output()**

---

# Création d’un composant assignment-detail

C’est un composant fils du composant **src/app/assignments**
Pour le créer, dans le terminal, aller dans le dossier ci-dessus avec **cd** **src/app/assignments**, puis exécuter la commande suivante :
```bash
ng g c --skip-tests assignment-detail
```

![Slide 101](./assets/image57.png)

---

# Créer une instance du sous-composant dans le composant principal

![Slide 102](./assets/image62.png)

```html
<div>
        -rr
      </p>
      } @else {
      <p appNonRendu>
      </p>
</div>
}
<h1>Detail d'un assignment</h1>
```

```ts
@Component({
  selector: 'app-assignment-detail'
  styleUrls: ['./assignment-detail.component.css']
  constructor() { }
  ngOnInit(): void {
```

- On regarde le sélecteur de assignment-detail.ts
- On insère son custom élément dans le template du composant père assignments.

---

# On va afficher le détail d’un Assignment quand on clique dessus...

```html
<mat-list>
    <h3 mat-subheader>
      {{ assignment.dateDeRendu | date: 'dd/MM/yyyy' }}
    </h3>
    <mat-list-item >
      @if (assignment.rendu) {
        <p appRendu matListItemLine>
        </p>
      } @else {
        <p appNonRendu matListItemLine>
        </p>
    <mat-list-item>
    <mat-divider></mat-divider>
  }
</mat-list>
```

Utilisation de MatList pour l’affichage. Rappel : on importe le  module correspondant !
On va utiliser donc `<mat-list>`, `<mat-list-item>`, `<mat-divider>` et quelques babioles...

![Slide 103](./assets/image54.png)

---

# Astuce pour formater la date

Utilisation du “pipe” dans le template, très pratique !
```html
<h3 mat-subheader>{{assignment.dateDeRendu | date}}</h3>
```
Pour en savoir plus, voir [ce tutorial sur le format des dates et options](https://www.angularjswiki.com/angular/angular-date-pipe-formatting-date-times-in-angular-with-examples/)…

![Slide 104](./assets/image65.png)

---

# Rendre les assignments clickables

On va rendre le `<mat-list-item>` clickable et appeler une méthode qui prendra en paramètre l’assignment cliqué :
```html
 <mat-list-item (click)="assignmentClique(assignment)">
```
et dans le TypeScript du composant assignments :
```html
Un nouveau Signal:
 assignementSelectionne = signal<Assignment|null>(null);
La méthode appelée quand on clique :
assignmentClique(assignment:Assignment) {
   this.assignmentSelectionne.set(assignment);
 }
```

---

# Mais comment passer l’info à assignment-detail

On a donc la propriété **assignmentSelectionne** qui vaut l’assignment cliqué
Et bien on va passer cette information au composant **assignent-detail** via le template (et via le binding avec [ ])
Mais avant on va déclarer une propriété récupérée en tant qu’attribut, dans le composant details (équivalent des props de VueJS et React)

---

# Première version (à l’ancienne) avec @Input

---

# Ajout d’une “prop” dans assignment-detail

```ts
import { Component, Input } from '@angular/core';
import { Assignment
@Component({
  selector: 'app-assignment-detail',
    imports: [],
    templateUrl: './assignment-detail.html',
  styleUrl: '
                class AssignmentDetail
  @Input()
    assignmentTransmis?: Assignment;
```

---

# Passage de l’assignment depuis le template du composant père

```html
<mat-list>
    <mat-list-item (click="assignmentclique(a[ assignment cliqué
        <p appNonRendu>
        </р> (propriété dans le
                composant père)
    </mat-list-item>
}
<mat-list> @Input dans le fils
<h1>Detail d'un assignment</h1>
<app-assignment-detail [assignmentTransmis]='assignmentSelectionne'>
```

---

# Il ne reste plus qu’à afficher l’assignment transmis dans le template du composant détail

```html
@if(assignmentTransmis) {
  <p>{{assignmentTransmis.nom}}</p>
}
```
Le **@if**  est là car sans lui lors du chargement initial de la page, assignementTransmis est undefined et une erreur s’affichait dans la console.

---

# Utilisation de signaux (Angular > 21)

- input() remplace @Input()
  - maintenant renvoie un InputSignal qui est un signal en lecture seule
  - rien ne change dans la syntaxe du binding dans le composant parent
- output() remplace @Output()

```html
// Avant
@Output() clicked = new EventEmitter<void>(;
// Maintenant
clicked = output<void>();
// Déclenchement identique
this.clicked.emit();
```

---

# Ajout d’un InputSignal dans assignment-detail

```ts
import { Component, input } from '@angular/core';
@Component({
  selector: 'app-assignment-detail',
  imports: [DatePipe],
  templateUrl: './assignment-detail.html',
  styleUrl: './assignment-detail.css',
export class AssignmentDetail {
```

---

# Passage de l’assignment depuis le template du composant père

```html
                УУУУ' І}</p>
          }
    </mat-list-item>
}
</mat-list>
```

```html
<mat-list>
    <mat-list-item (click="assignmentclique(a[ assignment cliqué
        <p appNonRendu>
        </р> (propriété dans le
                composant père)
    </mat-list-item>
}
<mat-list> @Input dans le fils
<h1>Detail d'un assignment</h1>
<app-assignment-detail [assignmentTransmis]='assignmentSelectionne'>
```

input signal du fils

signal du père

---

# Il ne reste plus qu’à afficher l’assignment transmis dans le template du composant détail

```html
@if (assignmentTransmis()) {
   <p>Nom du devoir : {{ assignmentTransmis()?.nom }}</p>
}
```
Le **@if**  est là car sans lui lors du chargement initial de la page, assignementTransmis est undefined et une erreur s’affichait dans la console.

---

# Utilisation de MaterialCard pour un plus bel affichage

Importer les modules angular dans le composant AssignmentDetail

```ts
  import { Component } from '@angular/core';
  import { CommonModule } from '@angular/common';
import { Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
  import { Assignment } from '../assignment.model';
@Component({
    selector: 'app-assignment-detail',
    standalone: true,
    styleUrl:'./assignment-detail.component.css'
  })
export class AssignmentDetailComponent {
    @Input() assignmentTransmis !: Assignment;
```

---

# Utilisation de `<mat-card>` dans le composant détail

![Slide 116](./assets/image66.png)

```html
assignments > assignment-detail > < assignment-detail.html > • mat-card > Ø mat-card-conte
          @if(assignmentTransmis) {
          <mat-card appearance="outlined">
            <mat-card-header>
              <mat-card-title>Details de l'assignment</mat-card-title>
              <mat-card-subtitle>On pourra ajouter image etc.</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>
                Cet assignment a pour nom : {{assignmentTransmis.nom}} <br>
                et pour date de rendu :
                {{assignmentTransmis.dateDeRendu | date:'dd/MM/yyyy'}} <br> You
                Blah Blah Blah......
              </p>
            </mat-card-content>
            <mat-card-actions>
              <button matButton>CLOSE</button>
            </mat-card-actions>
          </mat-card>
```

---

# Rajout d’une Material Checkbox pour indiquer si l’assignment a été rendu ou pas

Encore une fois : importer le ou les modules nécessaires !

```html
M Ts assignment-detail.ts M < assignment-detail.html M × < O O> •
assignments > assignment-detail > < assignment-detail.html > • mat-card > • mat-card-conte
          <mat-card appearance='outlined">
            <mat-card-header>
              <mat-card-subtitle>On pourra ajouter image etc.</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>
                Cet assignment a pour nom : {{assignmentTransmis.nom}} <br>
                et pour date de rendu :
                {{assignmentTransmis.dateDeRendu | date:'dd/MM/уyyy'}} <br>
                Blah Blah Blah......
            </mat-card-content>
            <mat-card-actions>
              <mat-checkbox>Rendu</mat-checkbox>
            </mat-card-actions>
          </mat-card>
```

```ts
import { Component, Input } from '@angular/core';
import { Assignment } from '../assignment.model';
Import < DatePipe ; from @angular/common';
@Component({
  selector: 'app-assignment-detail',
  imports: [ MatCardModule, MatCheckboxModule, DatePipe ],
  templateUrl: './assignment-detail.html',
  styleUrl: './assignment-detail.css'
})
export class AssignmentDetail {
  @Input()
  assignmentTransmis?: Assignment;
```

![Slide 117](./assets/image79.png)

---

# Implémentation de la logique de la checkbox

- On n’affiche la checkbox que si l’assignment n’a pas déjà été rendu
- Si on clique on met forcément la propriété “rendu” de l’assignment à true
- On va ajouter un méthode onAssignmentRendu() dans le composant detail

```html
</mat-card>
```

![Slide 118](./assets/image85.png)

```ts
onAssignmentRendu() {
    this.assignmentTransmis.set({
    });
```

NON

---

# Pourquoi ça ne marche pas ?

```ts
export class AssignmentDetail {
  assignmentTransmis = model<Assignment | null>(null);
  onAssignmentRendu() {
    if (this.assignmentTransmis()) {
      console.log('Changement de rendu pour :', this.assignmentTransmis());
      if (!this.assignmentTransmis()! rendu) {
            this.assignmentTransmis()!.rendu = !this.assignmentTransmis()!.rendu;
```

- AssignmentTransmis est un input Signal Read Only : on ne peut pas le modifier
- On pourrait en faire une copie modifiable mais il n’y aurait pas de modification dans le composant parent
- Solution : on utilise model() qui  crée un signal d’input qui est modifiable chez l’enfant
  - two-way binding natif
- Dans le template du composant parent on utilise la syntaxe du bInding bidirectionnel

![Slide 119](./assets/image76.png)

---

# Création d’un composant fils addAssignment

On va déplacer toute la logique d’ajout d’un assignment (template, etc.) dans un composant fils addAssignement
Mais le tableau des assignments et l’affichage de la liste des assignments restera à la charge du composant assignments
Comment faire ? Quels problèmes vont se poser ?

---

# Première étape : créer le composant

Vous commencez à connaître la méthode. On se rend dans src/app/assignments et on utilise la commande :
```bash
ng g c --skip-tests add-assignment
```

![Slide 121](./assets/image82.png)

---

# Afficher le fils dans le template du père

Et tester l’application pour vérifier que le template HTML du fils s’affiche bien !

```html
      <app-add-assignment></app-add-assignment>
      <h1>Liste des Assignments:</h1>
      <mat-divider></mat-divider>
      <mat-list>
@if (directive) Rendu
```

---

# Ensuite : déplacer le `<form>` du composant père dans le template du nouveau composant

```html
<h1>Ajout d'un Assignment</h1>
<form ngForm #assignmentForm (submit)=®onAjouterAssignment($event); assignme
      class="form'>
    <mat-form-field>
        <input matInput placeholder='Nom de l'assignment" name="nomAssignmer
    </mat-form-field>
    <mat-form-field>
        <mat-label>Choose a date</mat-label>
        <input matInput [matDatepicker]="picker"
                name="dateDeRendu"
                [(ngModel)]="dateDeRendu" required>
        <mat-hint>MM/DD/YYYY</mat-hint>
        <mat-datepicker-toggle matIconSuffix [for]='picker"></mat-datepicker
        <mat-datepicker #picker></mat-datepicker>
    </mat-form-field>
    <button mat-stroked-button color="primary"
        [disabled]="!nomAssignment || !dateDeRendu">
        Ajouter
    </button>
</form>
```

```ts
import { Component } from '@angular/core';
import {
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormsModule } from '@angular/forms';
import { Assignment } from '../assignment.model';
@Component({
  selector: 'app-add-assignment',
  imports: MatInputModule, MatFormFieldModule, MatButtonModule,
    MatDatepickerModule, FormsModulel,
  templateUrl: './add-assignment.html',
  styleUrl: './add-assignment.css'
export class AddAssignment {
  // Pour le formulaire, une variable par champ
  nomAssignment = ¼'';
    dateDeRendu!: Date;
  onAjouterAssignment(event:any) {
      // On crée un nouvel assignment
      const nouvelAssignment: Assignment = new Assignment();
      nouvelAssignment.nom = this.nomAssignment;
      nouvelAccianment dateDeRendu = thic dateheRendu"
```

Penser à déplacer de [assignements.ts](http://assignemnts.ts) vers [add-assignment.ts](http://add-assignment.ts) : les imports et les variables associées aux champs input du formulaire, et la méthode onAddAssignment (ou onSubmit), pour qu’il n’y ait plus d’erreurs.

---

# Finalement : on déplace la classe CSS .form

… du CSS du composant père vers le CSS du nouveau composant
On supprime le [disabled] qu’on s’était amusé à ajouter pour illustrer le binding…
On ajoute un import vers **../assignment.model.ts**
Et on va regarder ce que cela donne….

![Slide 124](./assets/image84.png)

---

# On a bien un problème…

En fait on ne peut accéder dans le composant fils au tableau des assignments qui est dans le composant père. Comment faire ?

```ts
export class AddAssignment {
  protected nomDevoir = signal('');
    onSubmit() {
      console.log('Formulaire soumis');
      const newAssignment = {
        nom: this.nomDevoir(),
        dateDeRendu: this.dateDeRendu(),
        rendu: false
```

Ceci ne peut pas fonctionner car le tableau des assignments est dans le composant parent

---

# On va arranger quelques trucs avant…

Avant de faire marcher l’ajout on va un peu arranger l’interface graphique en ajoutant un bouton “Ajouter Devoir” en haut de la fenêtre:
- Par défaut on voit la liste des assignments et le détail de l’un d’eux
- Si on clique le nouveau bouton on verra à la place le formulaire d’ajout, et plus la liste…
- Faisons cela avant de revenir sur le problème de l’accès au tableau des assignments...

---

# Dans le template du père (assignements.html)

```html
<button mat-flat-button color="accent"
       (click)="onAddAssignment()"
>   Ajouter Assignment
</button>

<mat-list>
   @for(assignment of assignments(); track assignment.nom) {
...
```

---

# Dans le fichier TypeScript du père (Assignments.ts)

Un nouveau signal :

 `protected formVisible = signal(``false)``;`
Un nouvelle méthode :
```ts
onAddAssignment() {
	this.formVisible.set(true);
}
```

---

# Du coup on peut utiliser ce flag pour montrer / cacher des parties du template

```html
<H1>{{ titre() }}</H1>
@if (formVisible()) {
    <app-add-assignment> </app-add-assignment>
@else {
    <button mat-flat-button color="accent"
        (click)="onAddAssignment()"
        Ajouter Assignment
    </button>
    <mat-list>
        </h3>
        <div matListItemTitle>
            {{ assignment.nom }}
        </div>
```

On ne va afficher QUE le formulaire (le composant fils add-assignment) que si formVisible vaut true, **sinon** on affichera le reste (le bouton d’ajout et la liste etc.)

---

# Pour communiquer enfant vers père : utilisation de Output() et d’EventEmitter

Principe : le fils (**add-assignment**) va envoyer un événement (“J’ai ajouté un nouvel Assignment”) vers le père (**assignments**) : c’est le **Signal output** qui va émettre cet événement. L'événement sera porteur de l’assignment ajouté.
Le père écoutera cet événement, récupérera le nouvel assignment et le rajoutera à la liste,
Puis on modifiera la valeur de la propriété **formVisible** pour à nouveau montrer la liste des assignments à jour...

```ts
v export class AddAssignment 1
      protected nomDevoir = signal('');
      protected dateDeRendu = signal(new Date());
        onSubmit() {
            const newAssignment = {
              nom: this.nomDevoir(),
              dateDeRendu: this.dateDeRendu(),
              rendu: false
            };
```

---

# Dans le composant père on écoute cet événement

Dans le template on va écouter ce nouvel événement custom que peut émettre le composant add-assignment :

```html
                • add-assignment.html
  <H1>{{ titre() }}</H1>
      </app-add-assignment>
v } @else
```

méthode de callback du père qui récupère les données reçues

émetteur déclaré dans le fils

assignment envoyé par le fils

Puis on va écrire la méthode qui va faire l’ajout.

![Slide 131](./assets/image97.png)

---

# On a presque fini, on fait un peu le ménage...

Virer ce “Hello World” : dans **app.component.html**
Afficher le bouton d’ajout sur la droite (et pas en bas) (ici [tuto CSS Flex](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) -à connaître-)

```html
@if (formVisible()) {
    <app-add-assignment (nouvelAssignment)='onNouvelAssignment($event)'>
    </app-add-assignment>
} @lse {
    <div class=container">
          <button mat-flat-button color=''accent'
              (click)='onAddAssignment()'
              class="ajout-btn"
          > Ajouter Assignment
          </button>
    </div>
```

```css
.container {
      display: flex;
      flex-direction: column;
}
.ajout-btn {
      align-self: flex-end;
```

![Slide 132](./assets/image88.png)

---

# Et si on clique le bouton, le formulaire apparaît

![Slide 133](./assets/image86.png)

---
layout: section
---

# Conclusion partielle

---

# Qu’a-t-on appris ?

- Comment créer des composants et lier des données à des vues
- Utiliser et créer des directives
- Styler des éléments sous condition
- Travailler avec un formulaire (il reste encore à apprendre)
- Passer les données entre composants (idem)
- Utiliser signal, input, output
- Debugguer Angular c’est dur :
  - Pas d’extension de navigateur
  - Le compilateur à la volée casse souvent
  - Savoir quel module il faut importer et d’où ce n’est pas évident
- On peut néanmoins faire des choses puissantes :
  - MVVM les pipes `{{assignment.dateDeRendu | date}}`, Angular très complet, etc.

---

# Exercice à faire : dans le composant détail, ajouter une bouton DELETE pour supprimer un assignment

En utilisant le transfert d’information fils -> père que nous venons de voir !
A vous de jouer !!!
CORRECTION FAITE AVEC DES SIGNAUX : voir vidéo
Note: en passant l’assignment transmis comme ceci :
```ts
       [assignmentTransmis]="assignmentSelectionne()"
```
Le fils n’a que la valeur, pas la référence du signal et ne peut donc pas faire un set(null) pour cacher son affichage. On le fait donc dans le père.
Si on avait transmis        `[assignmentTransmis]``=``"assignmentSelectionne"` sans les parenthèses on aurait pu faire le set.

---
layout: section
---

# Partie 6 - utilisation de “services”

---

# Nous allons étudier...

- Création d’un premier service
- Déplacer les données qu’on manipule dans ce service et les consommer dans des composants
- Comprendre le mécanisme des “Observables”
- Créer des méthodes pour travailler avec des Observables
- Injecter des services dans d’autres services

---
layout: section
---

# Apprendre comment marchent les services, création d’un premier service

---

# Services ?

Pourquoi a-t-on besoin de cette notion de “service” (qui n’existe pas en React et VueJS) ?
Comment fonctionnent les services.
Création d’un premier service.

---

# Pourquoi des “services”

L’idée proposée par les créateurs d’Angular est qu’on ne doit pas gérer les données dans les composants.
Les composants doivent avant tout “présenter” les données.
Les services sont là pour fournir les données aux composants de l’application.
On peut avoir plusieurs services spécialisés dans tel ou tel type de données (sources différentes, types différents etc.)
On peut même avoir des services qui utilisent d’autres services.

---

# Services inspirés de REST...

![Slide 142](./assets/image103.png)

---

# Création d’un service

Comme pour les composants, on va utiliser CLI
Naviguer dans le dossier de l’application et dans un terminal, taper :
```html
ng generate service <nom-du-service>
```
Et si on ne veut pas de fichier de test unitaires :
```html
ng g s --skip-tests <nom-du-service>
```

---

# Ajout d’un service “assignments” dans le folder “shared” de notre application

```ts
EXPLORER
                import { Injectable } from '@angular/core';
/ ASSIGNMENT-APP 2
                @Injectable({
    .angular 4 providedIn: 'root',
    .vscode
                export class AssignmentsService {
    public
    src 8
    app
                PROBLEMS 1 OUTPUT TERMINAL PORTS OUTPUT TERMINAL PORTS • zsh - shared + v •
  > assignments
      shared (base) donati@MacBook-Pro-4 assignment-app % cd src/app/shared
                (base) donati@acBook-Pro-4 shared % ng g s --skip-tests assignments.service
      assignments.service.ts CREATE src/app/shared/assignments.service.ts (123 bytes)
      T5 non-rendu.ts (base) donati@MacBook-Pro-4 shared % |
```

```bash
cd src/app/shared
ng g s --skip-tests=true assignments.service
```

---

# Angular < 17 seulement! Pas la peine d’ajouter le service créé dans la section “providers” du fichier app.module.ts (vieilles versions)

```ts
@Injectable({
    // permet d'éviter de l'ajouter dans les modules....
    providedIn: 'root'
```

Car le service est déclaré avec **providedIn** : ‘root’
Voir doc sur les services.

---
layout: section
---

# Déplacer les données dans le service et l’injecter dans le composant qui va l’utiliser

---

# Rappel sur “Dependency Injection” (CDI en Java)

```ts
                assignments-service.ts
                @Injectable({
                providedIn: 'root'
                export class AssignmentsService {
Dependency
  Injection
                assignments.component.ts
                constructor(private assignmentsService: AssignmentsService) ()
                ngOnInit() €
                // WRONG
                const assignmentSyc = new AssignmentsService();
                // CORRECT
                this.assignmentsService.getAssignments();
```

![Slide 147](./assets/image106.png)

![Slide 147](./assets/image100.png)

---

# inject - depuis Angular 14

- Plutôt que d’injecter la dépendance (ici le service) dans le constructeur du composant qui l’utilise, on initialise un attribut avec la fonction ***inject***

```ts
ngOnInit(): void {
```

- Avantages :
  - lisibilité et cohérence avec les Signals
  - héritage plus facile
  - composabilité : une fonction peut utiliser inject

---

# Déplacement des données et ajout d’un getter dans le service

```ts
@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
    assignments : Assignment[] = [
    {
        nom : "TP Angular",
        dateDeRendu : new Date("2025-09-25"),
        rendu : false
    {
        nom : "Projet Java",
        rendu : true
    {
        nom : "Examen HTML",
        dateDeRendu : new Date("2025-10-15"),
        rendu : false
  ];
```

On déplace le tableau des assignments du composant assignments.ts vers le service assignments.service.
- ce n’est plus un Signal !
On ajoute une méthode getAssignments:Assignment[] {...}

```ts
export class AssignmentService {
    getAssignments() : AssignmentI]{
    return this.assignments;
    constructor() {
      console.log(Service Assignments créé !l);
```

---

# Injection du service dans le le composant assignments avec inject( )

```ts
})
export class Assignments implements OnInit {
  protected formVisible = signal(false);
  protected assignments! : Assignment[];
  ngOnInit(): void {
      console.log('Assignments est initialisé');
      console.log('Devoirs chargés depuis le service');
```

```ts
      import { Component, OnInit } from '@angular/core';
      import { AssignmentsService } from '../shared/assignments.service';
      import {Assignment} from './assignment.model';
      @Component({ 1 - Injection du service
        selector: 'app-assignments'
2 - Utilisation du service ponent.html',
        styleUrls: ./assignments.component.css'l
      export class AssignmentsComponent implements OnInit {
        titre = "Non application sur les Assignment! !";
        formVisible = false;
        assianem IntSelectionne:Assignment;
        assignmints: Assignment[];
        consty octor orivate assignmentService:AssignmentsService) { }
        ngOnInit(): void {
          this.assignments = this.assignmentService.getAssignments();
```

Puis vérifier que l’application fonctionne comme avant !
Attention : dans le template html il faut mettre assignments et pas assignments() dans le @for car ce n’est plus un signal !

1. injection du service

2. utilisation du service

---

# Utilisation d’Observables

Ca ne vous rappelle rien ? Observer/Observable en Java, le MVC ?
On va faire un bref rappel de ce que sont des objets “Observables”,
Comment les déclarer,
Comment les manipuler...

---

# Observable en Angular ?

Un Observable va permettre de manipuler des données asynchrones.
Un Observable va permettre de s’abonner (subscribe) à des données asynchrones.
- Il propose un flux de données qui seront “publiées” et on pourra s’y “abonner”. Oui, c’est la pattern publish/subscribe !
- Plusieurs données pourront être émises au cours du temps
- Un Observable a des opérateurs comme **.map()**, **.filter()** et **forEach()**
Les Observables font partie d’un module standard Angular appelé RxJS

---

# Mais… on a déjà les promesses en JavaScript !

- Observables :
  - Un flux de données qui reste ouvert,
  - Un Observable peut être “annulé” (cancelled),
  - Fournit des opérateurs (map, forEach…)
  - Mécanisme assez lourd (à la JavaEE, patterns, encore des patterns)
  - Au coeur de modules comme HttpClient qui sert aux requêtes REST.
- Promesses :
  - Se résolvent une fois que les données sont reçues,
  - Ne peuvent être annulées,
  - Pas d’opérateur
  - Mécanisme léger, à la JS (simples à utiliser avec async/await/Promise.All etc.)

---

# Ajout d’un Observable dans le service assignments

On va importer la classe **Observable** de **rxjs**
Au lieu de retourner le tableau des assignments, on va retourner un **Observable**.
Cela se fait au travers du package **of** (operator function) proposé par le module **rxjs**

```ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {Assignment} from '../assignments/assignment.model';
```

```html
getAssignments():Observable<Assignment[]> {
    return of(this.assignments);
                transforme le tableau en Observable
```

---

# On ne va plus manipuler les assignments de la même manière dans le composant assignments

```ts
titre = "Mon application sur les Assignments !";
formVisible = false;
assignementSelectionne:Assignment;
assignments: Assignment[];
ngOnInit(): void {
  this.getAssignments(); Renvoie un Observable
getAssignments() {
  this.assignmentService.getAssignments()
```

Puis vérifier que l’application fonctionne comme avant !

---
layout: section
---

# Ajout de méthodes ADD et DELETE dans le service

---

# Ajout d’une méthode addAssignment au service

Rappel : on va renvoyer un Observable (pour cette fois, juste une chaine de caractère qui indiquera que l’ajout a été effectué)

```html
getAssignments():Observable<Assignment[]> {
  return of(this.assignments);
addAssignment(assignment: Assignment): Observable<string> {
  this.assignments.push(assignment);
  return of('Assignment ajouté');
```

---

# Et modification du composant assignments

```ts
onNouvelAssignment(event:Assignment) {
    // this.assignments.push(event);
    this.assignmentService.addAssignment(event)
      .subscribe(message => console.log(message));
    this.formVisible = false;
```

Puis vérifier que l’application fonctionne comme avant !

---

# Ajoute d’une méthode UPDATE

```ts
// ici envoyer requête PUT à une base de données...
// en mettant sa propriété rendu à true, et bien, cela
// l'a aussi modifié dans le tableau
return of('Assignment service: assignment modifié !')
```

---

# Exercice

Modifier le composant “detail” :
- Pour que la checkbox de mise à jour mette à jour l’assignment en utilisant la méthode du service présentée dans le slide précédent,
- Pour que le bouton “delete” que vous aviez ajouté en tant qu’exercice dans une leçon précédente, permette de supprimer l’assignment.

---

# Correction pour l’update...voici le composant “détail” modifié

```ts
import { AssignmentsService } from '../shared/assignments.service';
@Component({
  selector: 'app-assignment-detail',
  imports: [MatCardModule, MatCheckboxModule, DatePipe, MatButtonModulel,
  templateUrl: './assignment-detail.html',
  styleUrl: './assignment-detail.css',
  assignmentTransmis = input<Assignment | null>(null);
  protected assignmentService = inject(AssignmentsService);
  onAssignmentRendu() {
    if (this.assignmentTransmis()) {
      this.assignmentTransmis()!.rendu = !this.assignmentTransmis()!.rendu;
      this.assignmentService
      .updateAssignment(this.assignmentTransmis()!)
      .subscribe(
          response => {
            console. log (response);
```

- on n’a plus besoin de model mais input (binding unidirectionnel)
- il faut changer le binding dans le template de Assignments

---

# Correction pour le DELETE

Partie 1 ajout d’un bouton DELETE + CSS dans le composant detail

```html
<mat-card-actions id='bottomi>
      <mat-checkbox *ngIf="!assignmentTransmis.rendu" (click)="onAssignment
        Devoir rendu
    </mat-checkbox>
      <button mat-flat-button color="warn' (click)="deleteElem()">
        DELETE ME
      </button>
</mat-card-actions>
```

![Slide 162](./assets/image119.png)

```css
#bottom {
  display:flex;
  align-items: flex-end;
```

![Slide 162](./assets/image110.png)

---

# Correction pour le DELETE

Dans le service :

![Slide 163](./assets/image112.png)

---

# Correction pour le DELETE

Dans le composant détail :

```ts
nts > assignment-detail > TS assignment-detail.component.ts > AssignmentDetailComponent > @ onA
            onDelete() {
              this.assignmentsService.deleteAssignment(this.assignementTransmis)
                .subscribe((message) console. log (message));
```

---

# Soucis : la carte avec le detail reste affichée...

Il faut mettre l’`assignmentTransmis` à null ou undefined pour que la carte n’affiche plus le détail.
NOTE : si jamais vous êtes en mode “strict” (par défaut), deux possibilités :
- ajouter : **i****f (!this.assignmentTransmis) return;** à la première ligne dans la fonction!
- Ou bien désactiver le mode strict: éditer **tsconfig.json** **et changer** **strict:true, en strict:false**

![Slide 165](./assets/image113.png)

---
layout: section
---

# Injecter un service dans un autre service

---

# Exemple avec un “logging service”

```bash
cd src/app/shared
ng g s --skip-tests=true logging.service
```

```ts
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
export class LoggingService {
  constructor() { }
```

---

# Ajout d’une méthode log(nomAssignment, action)

On ajoute une méthode qui va par exemple afficher dans la console :
assignment TP1 angular ajouté, assignment TP2 React supprimé etc.
Ce service va être utilisé par les autres services dans src/app/shared, il va être un “sous-service” local, pas besoin de le déclarer dans les app.module.ts, il suffira de l’importer...

```ts
log(assignmentName, action) {
  console.log("Assignment " + assignmentName + "" + action);
```

---

# Injection de ce service dans le service assignments

```ts
constructon private loggingService:LoggingService)
  return of(this.assignments);
  this.assianments,push(assianment).
  return of('Assignment ajouté');
```

---

# Qu’a-t-on appris ?

A utiliser la notion de service pour exposer des données à des composants de manière centralisée
A les injecter dans les composants (à propos, combien d’instances sont créés ?)
La notion d’Observable pour des données asynchrones (publish/subscribe)
Utiliser des observables
A implémenter l’équivalent d’un service client front-end RESTFUL/CRUD
A créer un service local et à l’injecter dans un autre service (logging)

---
layout: section
---

# Partie 7 - Utilisation d’un routeur

---

# Ce que l’on va voir

- La notion de “routes” en Angular
- Initialisation des routes
- Naviguer dynamiquement dans l’application
- “Queries” et routes
- Protéger des routes

---
layout: section
---

# Les bases des “routes”

---

# Routeur Angular

- Angular [vient avec un module “routeur” en standard](https://angular.io/guide/router)(contrairement à React et Vue)
- Le routeur Angular reprend le modèle de navigation du navigateur Web
  - On entre un URL pour naviguer vers une “page”.
  - Ou bien on clique sur un lien dans une page pour naviguer vers une autre page.
  - On peut utiliser l’historique de navigation et les boutons en forme de flèche du navigateur pour revenir à la page précédente ou aller à la page qu’on a déjà consultée.
- Rappel on a pas de vraies “pages” car les applications Angular sont des Single-Page WebApps
  - Mais on imaginera une page comme un “état affiché” à un instant donné, et associé à un URL.

![Slide 174](./assets/image132.png)

---

# Pourquoi a-t-on besoin des routes ?

Car les URLs sont utiles !
Ils peuvent êtres partagés, via mail, chat etc. et permettent d’aller directement à une page donnée (ex: lien vers un produit Amazon, une vidéo YouTube etc.)
Sans routeur et sans routes notre application sur les Assignments a un seul URL : [http://localhost:4200](http://localhost:4200) !
- On voudrait peut-être avoir un URL unique quand un assignment est affiché en détails ?
Ceci n’est pas pratique. Dans de vraies applications, 99% du temps on aura besoin d’un routeur.

---

# On va modifier notre application !!!

On va donner un titre à l’application et on va lui donner un URL nommé !
On modifie le composant “root” app.component.ts et son template

```ts
    @Component(1
      selector: 'app-root',
      imports: [Routeroutlet, MatButtonModule, MatIconModule, MatDividerModule, Assignments],
      templateUrl: './app.html',
      styleUrl:'./app.css'
    export class App implements OnInit {
} titre = "Application de gestion des assignments";
      nomDuProf = 'Michel Buffa';
      ngOnInit(): void {
```

```html
<!-- NE PAS UTILISER A HREF=...
<h1><A HREF="....">{{titre}}</A></h1>
<h1>
      <nav>
          <a routerLink="/home">{{titre}}</a> You, il y
      </nav>
<h1>
<app-assignments></аpp-assignments>
```

---

# On teste l’application

Sans rien faire d’autre l’application fonctionne mais l’attribut routerLink ne fonctionne pas.
C’est normal, par défaut les navigateurs ignorent simplement les tags html inconnus et les attributs inconnus.

![Slide 177](./assets/image131.png)

---

# Initialisation des routes : ça se passe dans app.route.ts ! (depuis Angular 17)

```ts
      import { Routes } from '@angular/router';
      import { Assignments } from './assignments/assignments';
    export const routes: Routes = [
          // home page qui sera affichée avec l'url http://localhost:4200
3502990 // ou http://localhost:4200
          // elle va être redirigée vers la page /home
          { path: ', redirectTo: '/home', pathMatch: 'full' },
          // page home qui sera affichée avec l'url http://localhost:4200/home
          { path: 'home', component: Assignments }
    1;
```

---

# Le routeur est ok, les routes aussi, Il reste à déclarer `<router-outlet>` dans le template du composant root

On teste l’application !

```html
      <!-- NE PAS UTILISER A HREF=...
      <h1><A HREF="....">{{titre}}</A></h1>
      <h1>
          <nav>
              <a routerLink="/home">{{titre}}</a>
          </nav>
                Affichera le composant correspondant à la
      </h1>
                route (à J'URL). Un URL finissant par / ou
                /home affichera ici le composant Assignments
      krouter-outlet></router-outlet> ou, chande
      <!-- On n'a plus besoin de ceci : Du coup on n'a plus besoin de
      <app-assignments></app-assignments> ceci !
} ->
```

![Slide 179](./assets/image136.png)

```ts
      import { Component, OnInit, signal } from '@angular/core';
      import { Routeroutlet, RouterLink } from '@angular/router';
      import { MatButtonModule } from '@angular/material/button';
      @Component({
        selector: 'app-root',
        imports: imports: [RouterOutlet, RouterLink,|
        templateUrl: './app.html',
        styleUrl: './app.css'
      })
      export class App implements OnInit {
16 ⅓ titre = "Application de gestion des assignments";
        nomDuProf = 'Michel Buffa';
```

---

# Ajout d’une route /add pour l’ajout d’un assignment

```ts
import { Routes } from '@angular/router';
import { Assignments } from './assignments/assignments';
import { AddAssignment } from './assignments/add-assignment/add-assignment';
import { AssignmentDetail } from './assignments/assignment-detail/assignment-detail';
import { EditAssignmentComponent } from './assignments/edit-assignment/edit-assignment';
export const routes: Routes = [
    // home page qui sera affichée avec l'url http://localhost:4200
    // ou http://localhost:4200
    // elle va être redirigée vers la page /home
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    // page home qui sera affichée avec l'url http://localhost:4200/home
    { path: 'home', component: Assignments !,
    { path: 'add', component: AddAssignment s,
```

---

# Modification du template de assignments.html

On n’a plus besoin du **@if ... @else** puisque c’est le **`<router-outlet>`** qui affichera tel ou tel composant. Plus besoin de cacher des parties de la page…
On a va ajouter un attribut **routerLink** au bouton d’ajout
Et on teste que cela fonctionne encore au niveau de la navigation...

```html
      <!-- Le @if ... @else... devient inutile, grace
        au router, on affichera le composant d'ajout que si On n'a plus besoin
        l'URL (la route) finit par /add -> de tester formVisible
      <!--@if(formVisible) {
      <app-add-assignment (nouvelAssignment)="onNouvelAssignment($event)">
      </app-add-assignment>
      } @else {
      <div class="container">
          <button mat-flat-button color="accent" class="ajout-btn"
                (click)="onAddAssignmentBtnClick()"
          >
          Ajouter Assignment Plus utile ! On va l'enlever!
          </button>
      </div>
      <h1>Liste des Assignments:</h1>
      <mat-divider></mat-divider>
      <mat-list>
          @for(assinnment of assinnments: track assianment.nom) <
PROBLÈMES SORTIE TERMINAL PORTS GITLENS
```

```html
<!-- Le @if... @lse... devient inutile, grace
  au router, on affichera le composant d'ajout que si
  l'URL (la route) finit par /add ->
<!--@if(formVisible) {
<app-add-assignment (nouvelAssignment)="onNouvelAssignment($event)">
</app-add-assignment> Nouvelle version du HTML du bouton
} @else { d'ajout. On encadre le bouton
                dans un <a routerLink...> pour naviguer
<div class="container"> vers le composant d'ajout via la route
    <div class="ajout-btn"> "/add"
          <button mat-flat-button color="accent'>
              Ajouter Assignment
          </button>
        </a>
    </div>
<div>
```

```ts
      import { Component, OnInit } from '@angular/core';
      import { MatDividerModule } from '@angular/material/divider';
      import { MatButtonModule } from '@angular/material/button';
      import { MatListModule } from '@angular/material/list';
      import { AssianmentDetail ] from '/assianment-detail/assignment-detail';
      import { RouterLink } from '@angular/router'; Penser à ajouter l'import
                de RouterLink dans le
    import { DatePipe } from '@angular/common';
      import { Rendu } from "../shared/rendu"; typescript du composant
      import { NonRendu } from "../shared/nonRendu"; pour que <a routerLink>
                fonctionne !
      import { Assignment } from './assignment.model';
      import { AddAssignment } from "./add-assignment/add-assignment";
      import { AssignmentsService } from '../shared/assignments.service';
      @Component({
      selector: 'app-assignments',
        imports: [MatDividerModul , DatePipe, Rendu, NonRendu,
19 ½ MatButtonModule ssignmentDetail, MatListModule, AddAssignment,
        RouterLink]
      templateUrl: './assignments.html',
      styleUrl: './assignments.css'
```

---

# On va localiser l’ajout dans add-assignment

On supprime l’utilisation du service dans app.assignments

```ts
export class Assignments implements OnInit {
  /*
  onAddAssignmentBtnClick() {
    console.log("onAddAssignmentBtnClick");
    this.formVisible = true;
    // on demande au service de l'ajouter
      .subscribe(message => {
        console.log("Assignment ajouté avec succès");
        // la liste côté composant
        // On cache le formulaire
        this.formVisible = false;
*/
```

---

# On va localiser l’ajout dans add-assignment.ts

On va utiliser **assignements.service** directement dans le composant d’ajout

```ts
      S1
export class AddAssignment 1
}
                Inutile
      // Pour le formulaire, une variable par champ
        nomAssignment = i;
        dateDeRendu!: Date;
        onAjouterAssignment(event: any) {
        // On crée un nouvel assignment
        nouvelAssignment.nom = this.nomAssignment;
        nouvetAssignment.rendu = false; // Par défaut, il n'entu fîle rendu
        //this.nouvelAssignment.emit(nouvelAssignment);
          .subscribe message => Le composant d'ajout fait
            console.log (message); directement l'ajout en
          });
                utilisant le service !
```

Puis vérifier que l’application fonctionne comme avant en cliquant sur le bouton d’ajout d’un assignment

---
layout: section
---

# Navigation dynamique

---

# Associer un URL unique à chaque assignment dans la vue “détail”

Il va falloir générer des “URLs dynamiques” à la volée en fonction de l’assignment cliqué.
Un peu comme avec le module “express” de NodeJS, on va pouvoir indiquer dans les routes les parties “variables”. Ca se passe dans **app.routes.ts** :

**:id** va agir comme une “propriété dynamique, que l’on pourra voir dans le code TypeScript du composant détail.

```ts
export const routes: Routes = [
    // ou http://localhost:4200 :id ici indique une partie variable. On aurait pu
                prendre n'importe quel nom au lieu de 'id'
                on manipulera cet élément depuis le fichier
    { path: '', redirectTo: '/home', pathMatch: 'full' }typescript du composant
    { path: 'home', component: Assignments },
    path. ladd' comnonant. Adtfanment }
```

---

# L’objet snapshot du router Angular

- L’objet **snapshot** du router Angular permet de :
  - Obtenir un paramètre à partir d’un attribut routerLink,
  - Obtenir l’ID assigné par le **routerLink** pour obtenir un “snapshot” d’une des propriétés de l’objet **snapshot****,**
- Dans notre exemple, on a appelé cette propriété **id** mais cela aurait pu être n’importe quoi (“nom”, “âge” etc.)
- On y accèdera dans le composant avec : **this.route.****snapshot****.****params****[’id’]**
- **params** ici indique qu’il s’agit d’un élément présent dans l’URL
```ts
Exemple http://localhost:4200/assignment/1
```

---

# Ajout d’un routerLink dans le template du composant assignments.html

Et il va falloir ajouter une propriété id dans le modèle des assignments, et modifier le service d’ajout pour générer un id...

```html
      <h1>Liste des Assignments:</h1>
      <mat-divider></mat-divider>
      <mat-list>
          @for(assignment of assianments; track assianment.nom) {
} <nav>
26 ⅓
28 ⅔
                @if(assignment.rendu) {
                <p appRendu>
                L'assignment '{{assignment.nom}]" a été rendu.
                </p>
                } @else {
                <p appNonRendu>
                A RENDRE : "{{assignment.nom}}" !
                </р>
                </mat-list-item>
            </a>
          </nav>
      <mat-list>
```

```ts
export class Assignment 1
              id!: number;
              nom!: string;
              dateDeRendu!: Date;
              rendu!: boolean;
```

---

# Ajout d’une propriété id aux assignments

![Slide 188](./assets/image139.png)

```ts
export class Assignment {
        id:number;
        nom:string;
        dateDeRendu:Date;
        rendu?: boolean;
```

```ts
export class Assignment
  id!: number;
  nom!:string;
  dateDeRendu! :Date;
  rendu! : boolean;
```

```ts
export class AssignmentsService {
  assignments:Assignment[] = [
      id:1,
      nom:"TP1 sur WebComponents, un lecteur audio amélioré",
      dateDeRendu: new Date('2020-01-17'),
      rendu : true
      id:2,
      nom:"TP2 sur Angular, un joli gestionnaire de devoirs (Assignments)",
      dateDeRendu: new Date('2020-12-15'),
      rendu : false
      id:3,
      nom:"TP3 sur Angular, utilisation du router et de Web Services",
      dateDeRendu: new Date('2021-01-04'),
      rendu : false
```

---

# Ajout d’une propriété id aux assignments

Il faut mettre à jour aussi le composant d’ajout pour que lors de l’ajout on génère un id aléatoire (qui ait des chances d’être unique):

```ts
export class Assignment {
        id:number;
        nom:string;
        dateDeRendu:Date;
        rendu?: boolean;
```

```ts
export class AddAssignment {
  onAjouterAssignment(event: any) {
    // On crée un nouvel assignment
    const nouvelAssignment: Assignment = new Assignment();
    nouvelAssignment.id = Math.floor(Math.random() * 100000); // un id au hasard
    nouvelAssignment.nom = this.nomAssignment;
    nouvelAssignment.dateDeRendu = this.dateDeRendu;
    nouvelAssignment.rendu = false; // Par défaut, il n'est pas rendu
    //this.nouvelAssignment.emit(nouvelAssignment);
    this.assignmentsService.addAssignment(nouvelAssignment)
      .subscribe(message => {
        console. log (message);
              YOU secor langes
      });
```

---

# Mais toujours pas de “vue des détails”

On va modifier **assignments.components.html** pour ne plus afficher directement les détails, mais laisser faire le routeur :

```html
    <mat-list>
        @for(assignment of assignments; track assignment.nom) {
        <nav>
            <a routerLink="/assignment/{{assignment.id}}'>
              <h3 mat-subheader>{{assignment.dateDeRendu| date:'dd/MM/yyyy'}}</h3>
              <mat-list-item (click)='assignmentClique(assignment)i>
                @if(assignment.rendu) {
                <p appRendu>
                L'assignment "{{assignment.nom}}" a été rendu.
                </p>
                } @else {
                <p appNonRendu>
                A RENDRE : "{{assignment.nom}}" !
                </p>
              <mat-list-item>
            </a>
        </nav>
    <mat-list>
44} <!-_
    <h1>Detail d'un assignment</h1>
    <app-assignment-detail [assignmentTransmis]='assignmentSelectionne' (deleteAssignment)='onDeleteAssi<
    </app-assignment-detail>
```

---

# Mais toujours pas de “vue des détails”

On va modifier **assignments.service.ts** en ajoutant une fonction qui renvoie un service à partir d’un id:

```ts
export class AssignmentsService {
    // Get assignment by id
    getAssignment(id: number): Observable<Assignment undefined> {
      const a = this.assignments.tind(a => > a.10 === 1d);
      return of(a);
```

---

# Mais toujours pas de “vue des détails”

On va modifier **assignments.detail.ts** :

```ts
      @Component(1
        selector: 'app-assignment-detail',
        imports: MatCardModule, MatCheckboxModule, DatePipe, MatButtonl,
        templateUrl: './assignment-detail.html',
        styleUrl: './assignment-detail.css'
} export class Assignon Penleve (plus d'assignment transmis par
} //@Input() le père)
        assignmentTransmis?: Assignment;
        @Output() deleteAssignment = new EventEmitter<Assignment>();
                private route: ActivatedRoute) { }
                Pour récupérer l'id dans
        ngOnInit(): void {
          this.getAssignment(); J'URL!
            YOU, ily a jours • Jusqu orrection du TP2
        getAssignment() {
          const id = +this.route.snapshot.params['id']; // le + convertit en number
                Utilisation du
            .subscribe(a => { service pour récupérer
              this.assignmentTransmis = a; l'assignement par
            });
                son id
```

Et on teste l’application !

![Slide 192](./assets/image149.png)

![Slide 192](./assets/image142.png)

---

# Et si on clique sur DELETE ou sur la checkbox “rendu” dans la vue détails ?

On veut retourner directement à la page d’accueil….
On va utiliser le routeur programmatiquement, avec sa méthode **navigate([...])**;

```ts
31%
        onAssignmentRendu() {
          if (this.assignmentTransmis) <
            this.assignmentTransmis.rendu =
  1 !this.assignmentTransmis.rendu;
            this.assignmentsService.updateAssignment(this.assignmentTransmis)
45 ⅔ .subscribe message
  // L'assignment a été modifié côté service
                console. loq (message):
                this.router.navigate(l'/home']);
        }
        onDeleteAssignment() {
          // l'assignment
          // Si on veut que le panneau de détails disparaisse de l'affichage
          // il faut remettre à null ou undefined this.assignmentTransmis
          //this.assignmentTransmis = undefined;
          this.router.navigate(['/home']); You, . y a 1 seconde • Uncommitted ch
```

```ts
      @Component({
        selector: 'app-assignment-detail',
        templateUrl: './assignment-detail.html',
        styleUrl: './assignment-detail.css'
      }1
} export class AssignmentDetail implements OnInit {
} //@Input()
        assignmentTransmis?: Assignment;
                private route: ActivatedRoute, { } On l'injecte dans le
                private router: Router
                constructeur
```

---

# Penser aussi à rajouter router.navigate après un ajout, dans le composant AddAssignment

Après un ajout, on veut retourner directement à la page d’accueil….
On va utiliser le routeur *programmatiquement*, avec sa méthode **navigate([...])**;

```ts
export class AddAssignment {
  onAjouterAssignment(event: any) {
    // On crée un nouvel assignment
    const nouvelAssignment: Assignment = new Assignment();
    nouvelAssignment.id = Math.floor(Math.random() * 100000); // un id au hasard
    nouvelAssignment.nom = this.nomAssignment;
    nouvelAssignment.dateDeRendu = this.dateDeRendu;
    nouvelAssignment.rendu = false; // Par défaut, il n'est pas rendu
    //this.nouvelAssignment.emit(nouvelAssignment);
    this.assignmentsService.addAssignment(nouvelAssignment)
      .subscribe(message { Et ne pas oublier de l'injecter dans
        console. log (message); le constructeur et de l'importer
      this.router.navigate(['/home']):
```

---
layout: section
---

# Envoie de “queries” ou “fragments” à des routes

---

# Mais de quoi s’agit-il ?

De paramètres dynamiques que l’on va pouvoir passer à des composants lors de la navigation.
S’utilisent à traver le router programmatiquement :
Ou en passant des informations par l’URL :

![Slide 196](./assets/image153.png)

![Slide 196](./assets/image159.png)

---

# Mais de quoi s’agit-il ?

On peut utiliser les “fragments” pour naviguer à un endroit précis d’une page :
Et on peut aussi utiliser l’objet snapshot :

![Slide 197](./assets/image162.png)

```ts
this.route.snapshot.queryParams;
this.route.snapshot.fragment;
```

---

# Mais de quoi s’agit-il ?

On utilisera un objet **route:ActivatedRoute** qu’on a déjà vu, au travers de ses propriétés **route.queryParams** ou **route.fragment** si les valeurs peuvent changer d’une navigation sur la page à l’autre….
A CORRIGER : en Angular 9, this.route.snapshot.queryParams etc.

```ts
this.route.queryParams.subscribe(
    next: params => console.log(params)
this.route.fragment.subscribe(
    next: fragment => console.log(fragment)
```

---

# Mise en pratique : ajout d’un composant edit-assignment

Comme d’habitude, dans le dossier “assignments” :
```bash
cd src/assignments
ng g c --skip-tests=true edit-assignment
```

```html
V ASSIGNMENT-APP 1 <p>edit-assignment works!</p>
  > e2e Add
  > node_modules
  v src
    v app
    v assignments
      > add-assignment
      > assignment-detail
      v edit-assignment
    TS_ assianment mode ts
```

---

# Nouveau code pour son template (vous pouvez sélectionner le texte, similaire à add-assignment...)

```html
@if(assignment) {
<div class="container">
 <h1>Edition de l'assignment {{assignment.nom}}</h1>
 <form ngForm class="form" #formupdate (submit)="onSaveAssignment(); formupdate.reset(); ">
   <mat-form-field>
     <input matInput placeholder="Edition du nom" [(ngModel)]="nomAssignment" name="assignment-name">
   </mat-form-field>
   <mat-form-field>
     <input matInput [matDatepicker]="picker" placeholder="Edition de la date" [(ngModel)]="dateDeRendu" name="date">
     <mat-datepicker-toggle matSuffix [for]="picker">
     </mat-datepicker-toggle>
     <mat-datepicker #picker></mat-datepicker>
   </mat-form-field>
```

```html
      <button mat-raised-button color="primary" [disabled]="((!nomAssignment)||(!dateDeRendu))">
     Sauver
   </button>
 </form>
</div>
}
```

---

# Nouveau code pour la partie métier (très similaire au composant details…)

```ts
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Assignment } from '../assignment.model';
import { AssignmentsService } from '../../shared/assignments.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
selector: 'app-edit-assignment',
standalone: true,
providers: [provideNativeDateAdapter()],
imports: [
  FormsModule,
  MatInputModule,
  MatFormFieldModule,
  MatDatepickerModule,
  MatButtonModule,
],
templateUrl: './edit-assignment.html',
styleUrl: './edit-assignment.css',
})
```

```ts
export class EditAssignment implements OnInit {
assignment: Assignment | undefined;
// Pour les champs de formulaire
 nomAssignment = signal('');
 dateDeRendu = signal(new Date());

 protected assignmentService = inject(AssignmentsService);
 protected router = inject(Router);
 protected route = inject(ActivatedRoute);

 ngOnInit(): void {
   this.getAssignment();
 }

 getAssignment() {
   // On va utiliser ActivatedRoute pour lire l'id dans l'URL
   const id = +this.route.snapshot.params['id'];     
   this.assignmentsService.getAssignment(id)
     .subscribe(a => {
       this.assignment = a;
       if(a === undefined) return;
       this.nomAssignment = a.nom;
       this.dateDeRendu = a.dateDeRendu;
     });
 }
```

---

# Nouveau code pour la partie métier (suite)

```ts
onSaveAssignment() {
  if (!this.assignment) return;
  if (this.nomAssignment == '' || this.dateDeRendu === undefined) return;

  // on récupère les valeurs dans le formulaire
  this.assignment.nom = this.nomAssignment;
  this.assignment.dateDeRendu = this.dateDeRendu;
  this.assignmentsService
    .updateAssignment(this.assignment)
    .subscribe((message) => {
      console.log(message);

      // navigation vers la home page
      this.router.navigate(['/home']);
    });
  }
}
```

---

# Ajout de la route pour l’édition dans le module

Et on teste dans l’application, en ajoutant /edit à la fin des URLs détails

```ts
export const routes: Routes = [
    // ou http://localhost:4200
    // elle va être redirigée vers la page /home
    { path: ', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Assignments },
    { path: 'add', component: AddAssignment },
    {
```

![Slide 203](./assets/image163.png)

---

# Ajout d’un bouton EDIT dans le composant détail

Premier essai avec une navigation “statique”, on modifie le template du composant **assignment-detail.html**

```html
@if(assignmentTransmis) {
<mat-card appearance="outlined">
  <mat-card-header>
    <mat-card-subtitle>On pourra ajouter image etc.</mat-card-subtitle>
  </mat-card-header>
  <mat-card-content>
    <p>
      et pour date de rendu :
      {{assignmentTransmis.dateDeRendu | date:'dd/MM/yyyy'}} <br> Route relative.
      Blah Blah Blah. Rajoute "/edit" à la
    </р> fin de l'URL courant
  </mat-card-content>
  <mat-card-actions class="container">
    @if(!assignmentTransmis.rendu) {
    <nav>
      <button mat-stroked-button color="primary" routerLink="edit'>EDIT</button>
    </nav>
    <button mat-flat-button color="warn' (click)="onDeleteAssignment()">DELETE</button>
  </mat-card-actions>
</mat-card>
```

![Slide 204](./assets/image165.png)

![Slide 204](./assets/image154.png)

---

# Ajout d’un bouton EDIT dans le composant détail

Autres possibilités avec une route “absolue” et donc de la navigation dynamique

```html
<nav>
  <button mat-stroked-button color="primary"
    |IrouterLink]="['/assignment', assignmentTransmis.id, 'edit']">EDIT
  </button>
< nav>
```

```html
<nav>
  <button mat-stroked-button color="primary"
    routerLink="/assignment/{{assignmentTransmis.id}}/edit">EDIT
  </button>
</nav>
```

---

# Troisième possibilité par router.navigate(...)

On va supprimer la navigation depuis le template HTML et utiliser un événément click sur le bouton EDIT. On appellera une méthode dans le TypeScript **onClickEdit()**

```html
<nav≥
    <button mat-stroked-button color="primary"
          (click)='onClickEdit()'>EDIT
    </button>
</nav>
```

![Slide 206](./assets/image158.png)

Et dans le assignment-detail.ts :

![Slide 206](./assets/image160.png)

Ou encore, autre possibilité :

Et on teste dans l’application, en vérifiant que l’id des assignments est bon !

---

# Passage de fragments dans l’URL (paramètres HTTP)

![Slide 207](./assets/image173.png)

![Slide 207](./assets/image168.png)

Utile pour naviguer à un endroit précis de la page (un fragment)

---

# Comment récupérer les queryParams et fragments dans le code d’un composant?

On va utiliser à nouveau **route:ActivatedRoute** pour cela…

```ts
                Dans le composantts ><
                cible de la navigation
ngOnInit(): void {
  this.getAssignment();
  // affichage des queryParams et fragment
  console. log('Query Params :");
  console.log(this.route.snapshot.queryParams);
  console.log('Fragment : ");
  console.log(this.route.snapshot.fragment);
```

![Slide 208](./assets/image164.png)

---

# Autre méthode avec des Observables (utile si les valeurs peuvent changer dynamiquement)

```ts
                private router:Router) { }
ngOnInit(): void {
  this.getAssignment();
  /*console.log("Query Params :");
  console.log("Fragment : ");
  this.route.queryparams
      .subscribe(params => {
          console.log("Query Params :");
          console.log(params);
  this.route.fragment
  .subscribe(fragment => {
        console.log('Fragment :');
        console.log(fragment);
```

![Slide 209](./assets/image164.png)

---

# Gestion des accès / mode admin etc.

- Création d’un service de gestion des authentifications : on va pouvoir filtrer quelles routes seront accessibles si on n’est pas identifié ou si on l’est par exemple…
  - Basé sur une authentification, c’est le cas le plus courant...
- On va voir ce qu’on appelle la “gestion des restrictions d’accès aux routes”.
  - Par exemple, autoriser la navigation après édition que si on a sauvegardé les modifications.
- Par exemple, on va voir comment créer une gestion de login pour donner des privilège au login “admin”.
  - Seul l’admin pourra éditer un Assignment par exemple...

---

# Création d’un service d’authentification

Dans le dossier shared, comme d’habitude pour les services,
```bash
ng g s --skip-tests auth.service
```

```ts
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
export class AuthService {
  constructor() { }
```

---

# On ajoute dans le service une propriété loggedIn et des méthodes pour dire qu’on s’est loggué ou déloggué

```ts
    import { Injectable } from '@angular/core';
З @Injectable({
      providedIn: 'root'
    export class AuthService {
      loggedIn = false;
      logIn() {
        this.loggedIn = true;
      logout () {
        this.loggedIn = false;
      // renvoie une promesse qui, lorsqu'elle est "résolved", renvoie si l'utilisateur
      // est admin ou pas. Pour le moment, renvoie true si il est loggé...
      isAdmin() {
        const isUserAdmin = new Promise(
          (resolve, reject) => {
            resolve(this.loggedIn)
        return isUserAdmin;
      }
```

Voir aussi [mon cours sur les Promesses](https://docs.google.com/presentation/d/1c7rQeBNUdQG8M7YD0QWqeqfNLZkQl362FUboHLN7yOk/edit?usp=sharing) (pour utilisation de new Promise)
[Mon cours sur async/await](https://docs.google.com/presentation/d/1BMoZuD2ncRWnHd8EHUsasjyAStY9WCr5Y06hBgdv2-U/edit?usp=sharing)
[Cours MDN sur les promesses](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Promise)

---

# Création d’un “gu ard” Angular (“auth guard”)

Avec CLI, toujours dans le dossier “shared” :
```bash
ng g guard --skip-tests=true auth
```
**Choisir l’option par défaut (CanActivate)**

---

# On va dans ce “auth guard” utiliser le service d’authentification pour donner le droit de naviguer ou pas...

```ts
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
  // injection par programme (au lieu de le faire dans
  // le constructeur d'un composant)
  let authService = inject(AuthService);
  let router = inject(Router);
  // si ça renvoie true, alors, on peut activer la route
  return authService.isAdmin()
  .then(authentifie => {
      if(authentifie) {
        console.log("Vous êtes admin, navigation autorisée !');
        return true;
      } else {
        console.log("Vous n'êtes pas admin ! Navigation refusée !");
        // et on retourne vers la page d'accueil
        router.navigate(['/home"]);
        return false;
```

---

# Et on ajoute “canActivate” à la route vers le composant d’édition

```ts
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
export class AuthService { Tester en
    loggedIn = false;
                mettant
    logIn() {
      this. loggedIn cue; à true,
                là on doit
    logout() {
      this. loggedIn = false; pouvoir
                editer tout
    // retvode une prome se le témpser est
    // est admin ou pas. Pour-
    isAdmin() 1
      const isUserAdmin = new Promise(
          (resolve, reject) => f
              resolve(this.loggedIn)
        return isUserAdmin;
```

```ts
import { Routes } from '@angular/router';
import { AssignmentsComponent } from './assignments/assignments.component';
import { AddAssignmentComponent } from './assignments/add-assignment/add-assignment.component';
import { AssignmentDetailComponent } from './assignments/assignment-detail/assignment-detail.component';
import { EditAssignmentComponent } from './assignments/edit-assignment/edit-assignment.component';
import { authGuard } from './shared/auth.guard';
export const routes: Routes = [
    {path: ', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: AssignmentsComponent},
    {path: 'add', component: AddAssignmentComponent},
    nath. 'accignment/'id' component. AscignmentDetailComponent]
    {path: 'assignment/:id/edit', component: EditAssignmentComponent, canActivate: [authGuard]},
];
```

Et on teste l’application. L’appui sur EDIT doit toujours renvoyer vers la page d’accueil !

---

# Ajout d’une GUI simplifiée pour se logguer...

```html
<div class="container">
  <h1>
      <nav><a routerLink="/home">{{title}}</a></nav>
  </h1>
  <mat-slide-toggle color="primary">Login</mat-slide-toggle>
</div>
<router-outlet></router-outlet>
```

Avant d’implémenter complètement, on va utiliser un slider material pour dire si on est admin ou pas… (**MatSlideToggleModule**).
Et on l’ajoute dans le template de **app.html**

![Slide 216](./assets/image188.png)

![Slide 216](./assets/image177.png)

---

# Ajout de la partie métier

```ts
import { Router } from '@angular/router';
@Component ({
  selector: 'app-root'
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
export class AppComponent {
  constructor
  login() {
    if(!this.authService.loggedIn) {
      this.authService.logIn();
    } else {
      this.authService.logout();
      // et on renvoie vers la home page
      this.router.navigate(l'/home']);
```

- Et on teste dans l’application,
- **Pour cela ajouter un écouteur (click) associé au** **`<mat-slider-toggle>`** **qui appelle la méthode** **login()****!**
- On essaie d’éditer sans être loggué -> ça doit renvoyer vers la page d’accueil.
- Si on est loggué on doit pouvoir éditer.

---

# Disabler le bouton EDIT si on n’est pas loggué...

Ça se passe dans le composant detail…..

N’oubliez pas de l’injecter dans le constructeur !

```html
<button mat-stroked-button color="primary"|
          (click)-"onClickEdit()"
          [disabled]="!isAdmin()"
Edit
</button>
```

```ts
protected loggedIn = signal(false);
isAdmin() : boolean {
    this.authService.isAdmin().then(isAdmin => {
    this.loggedIn.set(isAdmin);
    return this.loggedIn();
```

- Et on teste dans l’application,
- Le bouton doit être grisé/dégrisé selon qu’on est loggué ou pas…
- On utilise un signal …

---

# Exercices à faire jq la fin du cours / pour la prochaine fois

- Refaire tout ce que je vous ai montré (reprendre le repo Git si besoin).
- Modifier le programme pour avoir une identification par login/password
  - Ajouter un tableau de login/password/role (user/admin) dans le service d’authentification
  - Modifiez le code pour avoir isLogged() et isAdmin() au lieu de juste isAdmin()
- Au lieu du slider login, utiliser un bouton “connecter” qui redirige vers un formulaire de connexion (qui peut éventuellement remplacer le bouton, ou plus tard être un dialogue Material)
- Gérer le cas spécial de l’admin. Si on est loggué on peut naviguer partout mais on ne peut éditer/supprimer que si on est admin.
  - Mettre les boutons en grisé si on ne l’est pas
- Regarder comment insérer une Toolbar et une Sidebar dans la GUI de l’application. Voir doc en ligne d’Angular Material

---
layout: section
---

# Partie 8 : utilisation d’APIs RESTful

---

# Ce que nous allons voir...

Utilisation d’une BD NoSQL MongoDB et on va définir côté serveur des WebServices (une API pour accéder aux données)
Utilisation du module Angular HTTPClient pour requêter cette API
On va voir comment récupérer des données (GET) et travailler avec
On verra comment faire le CRUD sur les données (POST, UPDATE, DELETE)
On verra comment gérer les erreurs

---
layout: section
---

# BD Mongo (dans le cloud) et API (locale)

---

# MongoDB

Ici [un cours plus complet dessus](https://drive.google.com/file/d/16KPcPoJG0aUkI7YxIScGtdNWFs_GenJd/view?usp=sharing) que je donnais…
Quand on fait du MongoDB avec du Angular on dit que ça fait partie de la “**MEAN STACK**” (Mongo, Express, Angular, Node)
On va héberger une base Mongo dans le Cloud (Mongo Cloud sur mongodb.com) mais on gardera pour le moment la partie cliente (qui définit l’API) en local, sous NodeJS...

![Slide 223](./assets/image174.png)

---

# Création d’une base Mongo dans le cloud

Etape 1 : allez sur mongodb.com, créez un compte si besoin et connectez-vous

![Slide 224](./assets/image172.png)

---

# Création d’une base Mongo dans le cloud

Etape 1 : allez sur mongodb.com, créez un compte si besoin et connectez-vous

---

# Création d’une base Mongo dans le cloud

Etape 0 : allez sur mongodb.com, créez une nouvelle organisation et un nouveau projet (si vous n’en avez pas déjà)

![Slide 226](./assets/image193.png)

![Slide 226](./assets/image183.png)

---

# Création d’une base Mongo dans le cloud

Etape 2 : créer un cluster

![Slide 227](./assets/image199.png)

---

# Création d’une base Mongo dans le cloud

Etape 2 : créer un cluster (suite)

![Slide 228](./assets/image190.png)

![Slide 228](./assets/image195.png)

```ts
Cloud Provider & Region AWS, Frankfurt (eu-central-1)
      aws Google Cloud / Azure
* Recommended region C
  NORTH AMERICA ASIA EUROPE
    Oregon (us-west-2) * Singapore (ap-southeast-1) * Ireland (eu-west-1) *
    N. Virginia (us-east-1) * • Mumbai (ap-south-1) Frankfurt (eu-central-1) *
  AUSTRALIA
    Sydney (ap-southeast-2) *
Cluster Tier Mo Sandbox (Shared RAM, 512 MB Sfocyed
Base hourly rate is for a MongoDB replica set with 3 data bearing servers.
Shared Clusters for development environments and low-traffic applications
              Ter BAML Storade VCPIL Base Price
  • MO Sandbox® Shared 512 MB Shared Free forever
        MO clusters are best for getting started, and are not suitable for production environments.
      max connections Low network performance | 100 max databases 500 max collections
```

![Slide 228](./assets/image234.png)

---

# MongoDB configuration du cluster: network access

![Slide 229](./assets/image200.png)

**Si vous avez oublié de faire ça, v****ous pouvez cliquer sur “network access” et ajouter** **0.0.0.0/0 pour donner accès de n’importe quelle adresse !**

---

# MongoDB configuration du cluster: mongoDB user

![Slide 230](./assets/image182.png)

![Slide 230](./assets/image189.png)

---

# MongoDB configuration du cluster: Connexion

```html
Connect to ClusterO
    Set up connection security Choose a connection method Connect
Connecting with MongoDB Driver
1. Select your driver and version
We recommend installing and using the latest driver version.
Driver Version
  Node.js 5.5 or later
2. Install your driver
Run the following on the command line
  npm install mongodb
View MongoDB Node.js Driver installation instructions. C
3. Add your connection string into your pplicotion code
    View full code sample
  mongodb+srv://leodonati:<password>@clustero.hmqibqn.mongodb.net/?
  retryWrites=true&w=majority
Replace <password> with the password for the leodonati user. Ensure any option params are URL encoded .
  RESOURCES
  Get started with the Node.js DriveriỊẠạồỊ Node.js Starter Sample App &
  Access your Database Users & Troubleshoot Connections C
  Go Back Close
```

![Slide 231](./assets/image191.png)

On renseignera le password et le nom de la base

![Slide 231](./assets/image201.png)

![Slide 231](./assets/image202.png)

---

# Ajout d’une collection “assignments”

![Slide 232](./assets/image197.png)

![Slide 232](./assets/image220.png)

![Slide 232](./assets/image204.png)

assignmentsDB

assignments

![Slide 232](./assets/image192.png)

Rajouter id:1 en int32 pour que ça marche par la suite…

---

# Création d’un API avec NodeJS + Mongoose

- Le code du petit projet créant une API est disponible ici : [api.zip](http://miageprojet2.unice.fr/@api/deki/files/2962/=api.zip)
- Le dézipper à côté de assignment-app, et faire “npm install”
- Editer le code de serveur.js pour mettre votre propre URI de connexion à votre base (qu’on peut retrouver sur le site mongo, avec cluster/connect/connect application (slide 188)
  - Changer dans l’URI : nom / mot de passe (que vous retrouvez dans “database access”). Supprimez les < et > au début et à la fin du mot de passe.
  - Ca doit ressembler à ceci :

```html
// remplacer toute cette chaine par l'URI de connexion à votre propre base dans le cloud s
const uri = 'mongodb+srv://<utilisateur>:<password>@cluster0.euczw.mongodb.net/assignmentsDB?retryWrites=true&w=majority';
```

![Slide 233](./assets/image196.png)

Puis testez l’application en lançant “node server.js”, et en ouvrant l’URL [http://localhost:8010/api/assignments](http://localhost:8010/api/assignments) ça doit afficher l’assignment ajouté précédemment.

---

# Etudiez le code (serveur.js, routes/assignments.js et model/assignments.js)

- Par rapport à l’an dernier, plusieurs nouvelles choses sont proposées ici :
  - Avec [express](https://expressjs.com/) on utilise [app.route](https://expressjs.com/en/guide/routing.html) et non pas **app.get, app.post** comme on a vu l’an dernier. C’est une feature d’express qui permet de définir les routes de manière plus élégante, notamment en les chaînant sur un même URI (ex: GET, POST, DELETE, UPDATE sur /assignment/:id)
  - On utilise [Mongoose](https://mongoosejs.com/) qui permet la validation par schéma et la génération automatique de requêtes.

![Slide 234](./assets/image208.png)

---
layout: section
---

# Le module HttpClient

---

# Le module HttpClient va permettre de faire des appels Ajax vers des Web Services...

On l’importe dans **le service assignment.service.ts**

```ts
    import { Injectable } from '@angular/core';
    import { Assignment } from '../assignments/assignment.model';
    import i Observable, of } from 'rxjs';
    import { LoggingService } from './logging.service';
5 || import { HttpClient } from '@angular/common/http';
    @Injectable({
      providedIn: 'root'
    export class AssignmentsService {
11 | backendURL = 'http://localhost:8010/api/assignments';
      constructor(private loggingService: LoggingService, private http: HttpClient) { }
      getAssignments(): Observable<any> {
        return this.http.get<any>(this.backendURL);
      getAssignment(id: number): Observable<any> {
        return this.http.get<any>(this.backendURL+ id);
```

On l’injecte dans les composants ou services qui en ont besoin

```ts
constructor(private loggingService:LoggingService,
                private http:HttpClient) {}
```

On utilise ses méthodes get, post, put delete etc.

```html
getAssignment(id) : Observable<Assignment> {
  this.http:
  return of( J * get (method) HttpClient.get(url: string, ...
                * post
                * request
```

---

# Fournir le client HTTP à l’application

```ts
import i ApplicationConfig, provideBrowserGlobalErrorListeners, provideZon
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { MAT_DATE_LOCALE } from '@angular/material/core';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    {provide: MAT_DATE_LOCALE, useValue: ifr'}
};
```

---

# Angular 18 et supérieur: Ajouter ceci pour rendre HttpClient utilisable, dans app.config.ts

```ts
                Mic
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
export const appConfig: ApplicationConfig = {
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptorsFromDi())],
};
```

---

# Le module HttpClient va permettre de faire des appels Ajax vers des Web Services...

On l’importe dans **le service assignment.service.ts**

```ts
  const routes : Routes = [-.
  @NgModule(1
> declarations: [.
      imports: [
        BrowserModule,
        BrowserAnimationsModule,
        MatInputModule, MatFormFieldModule,
        MatDatepickerModule, MatNativeDateModule,
        MatListModule, MatCardModule, MatCheckboxModule,
        MatSlideTogaleModule,
        FormsModule HttpClientModule,
        RouterModule.forRoot (routes)
```

On l’injecte dans les composants ou services qui en ont besoin

```ts
constructor(private loggingService:LoggingService,
                private http:HttpClient) {}
```

On utilise ses méthodes get, post, put delete etc.

```html
getAssignment(id) : Observable<Assignment> {
  this.http:
  return of( J * get (method) HttpClient.get(url: string, ...
                * post
                * request
```

---

# Quelques mots encore sur RxJS...

Très utilisé quand on programme en Angular,
On l’a vu : fournir les de quoi manipuler des Observables,
Mais aussi très utilisé avec des requêtes asynchrones, notamment avec HttpClient

![Slide 240](./assets/image213.png)

---

# Ajout de HTTP GET dans le service assignments

![Slide 241](./assets/image222.png)

Et pas besoin de modifier le composant qui utilise **getAssignments()** car **this.http.get(...)** renvoie un Observable !

```ts
ıt.html TS assignments.component.ts assignments.component.html TS add-assignmen
            getAssignments() { On n'a rien changé
              this.assignmentService.getAssignments()
                .subscribe(assignments => this.assignments = assignments);
```

---

# Tester l’application

![Slide 242](./assets/image211.png)

Si cela ne marche pas :
- Vérifier avec les devtools, onglet Network/filtre XhR
- Vérifier dans la console du serveur
- Vérifier l’URI dans le code du serveur
- Vérifier qu’on a bien autorisé l’accès à la base dans le dashboard de Mongo Atlas (au pire, mettez 0.0.0.0/0 comme adresse IP pour autoriser de partout)

---

# Ok, mais si on clique pour avoir de détail ça ne marche pas...

![Slide 243](./assets/image225.png)

Exercice : à vous de faire marcher cela !

---

# Correction:

```html
          url = "http://localhost:8010/api/assignments";
38 > getAssignments():Observable<Assignment[]> {"
          // the id passed as parameter
          getAssignment(id) : Observable<Assignment> {
```

---

# Requêtes POST et PUT

```ts
4<
        // les routes
        const prefix = '/api';
        app.route(prefix + '/assignments')
            .get(assignment.getAssignments);
        app.route(prefix + '/assignments/:id')
            .get(assignment.getAssignment)
            .delete(assignment.deleteAssignment);
        app.route(prefix + '/assignments')
            .post(assignment.postAssignment)
            .put(assignment.updateAssignment);
```

Nous allons voir comment insérer un nouvel assignment à l’aide d’une requête HTTP POST
Et comment modifier un assignment à l’aide d’une requête PUT

---

# Ajout d’un assignment (POST)

![Slide 246](./assets/image229.png)

```ts
onSubmit(event) {
  event.preventDefault();
  newAssignment.id = Math.floor(Math.random()*1000);
  newAssignment.nom = this.nombevoir;
  newAssignment.dateDeRendu = this.dateRendu;
  newAssignment.rendu = false;
  //this.nouvelAssignment.emit(newAssignment);
  this.assignmentsService.addAssignment(newAssignment)
      .subscribe(message => console.log(message));
```

```html
addAssignment(assignment: Assignment): Observable<any>
  // this.assignments.push(assignment) avant on
  // this.loggingService.log(assignment.nom, "ajouté. retournait
                string
  //return of('Assionment aiouté'):
  return this.http.post<Assignment>(this.url, assignment);
```

---

# Modification d’un assignment (PUT)

```html
                TS assignr
                Observable<any>
// this.assignments.forEach((a, index)
// if (a === assignment) {
      this.assignments[index] = a;
"1 }
/ } :
// return of('Assignment mis à jour');
```

```ts
            onAssignmentRendu() {
Pourquoi on a .subscribe(message
changé cela ? console. loq (message); ... car on risquait
                this.router.navigate(['/home"]); d'afficher la page
                avant que les données
                n'aient été modifiées
                en base
```

```ts
event.preventDefault();
if(this.nomAssignment) {
  this.assignment.nom = this.nomAssignment;
if(this.dateDeRendu) {
  .subscribe(message => {
    console.log (message);
    this.router.navigate(['/home"]);
    // ou pourquoi pas ['/home" + this.assignment.id]
  >) ;
  //this.router.navigate(["/home"]);
```

---

# Suppression d’un assignment (DELETE)

![Slide 248](./assets/image245.png)

```ts
  4<
          // les routes
          const prefix = '/api';
Ф6 ª app.route(prefix + '/assignments')
            .get(assignment.getAssignments);
          app.route(prefix + '/assignments/:id')
            .get (assignment.getAssignment)
            .delete(assignment.deleteAssignment);
          app.route(prefix + '/assignments')
              .post(assignment.postAssignment)
            .put(assignment.updateAssignment);
```

```ts
onDelete() {
  this.assignmentsService.deleteAssignment(this.assignementTransmis)
    .subscribe( (message) => 1
      console.log (message);
      // On ne navigue vers /home qu'une fois l'assignment supprimé !
      this.router.navigate(['/home"]);
    /*this.assignementTransmis = null;*/
    //this.router.navigate(['/home"]);
```

```ts
      export class AssignmentsService {
      deleteAssignment(assignment: Assignment): Observable<any> k]
38 1 return this.http.delete<Assignment>(this.url + "/" + assignment.id);
```

Similaire au getAssignment avec un id dans l’URI

---

# Opérateurs fournis par le module RxJS

- Map
  - Semblable à JavaScript. Permet d’appliquer une fonction sur chaque élément d’une collection associée à un Observable.
- Pipe
  - Permet de “chaîner plusieurs fonctions” pour traiter un Observable avant de le retourner.
- catchError
  - Intercepte les Observables qui ont “échoué”, qui ont provoqué une erreur (mauvaise requête, URI, permissions, etc.).
- Tap
  - Utile pour débugger les Observables.
- Filter, pair, ….

---

# Exemple d’utilisation des opérateurs “pipe” et “map”

```html
// returns as an Observable the assignment that matches
// the id passed as parameter
getAssignment(id) : Observable<Assignment> {
    return this.http.get<Assignment>(this.url + "/" + id)
      .pipe(map(a => {
        a.nom += " transformé avec un pipe....";
        return a; Permet
      }>); de transfromer
                les données reçues
                avant de les délivrer
```

![Slide 250](./assets/image226.png)

```ts
                pipe n'a pas besoin
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; d'être importé
import { Observable } from 'rxjs';
import {Assignment} from '../assignments/assignment.model';
import { LoggingService } from './logging.service';
import {map} from 'rxjs/operators'; < Bien le prendre ici.
```

---

# On peut mettre plusieurs fonctions dans pipe. Ici on utilise l’opérateur tap pour débugger...

```html
4J // returns as an vuservavte une asstyment tnat latelles
      // the id passed as parameter
      getAssignment(id) : Observable<Assignment> {
        return this.http.get<Assignment>(this.url + "/" + id)
          .pipe(
            map(a => {
            a.nom += " reçu et transformé avec un pipe....";
            return a;
          }).
            tap(_
            console.log("tap: assignment avec id =" + id + " requête GET envoyée sur MongoDB cloud");
            })
```

![Slide 251](./assets/image237.png)

---

# Gestion des erreurs: utilisation de l’opérateur catchError dans le pipe

![Slide 252](./assets/image250.png)

```html
// the id passed as parameter
getAssignment(id) : Observable<Assignment> {
  return this.http.get<Assignment>(this.url + "/" + id)
    .pipe(
    map(a => {
      a.nom += " reçu et transformé avec un pipe....";
      return a;
    })•
    tapl_ →{
      console.log("tap: assignment avec id = " + id + " requête GET envoyée sur MongoDB cloud');
    catchError(this.handleError<Assignment>('getAssignment(id=${id})'))|
                Méthode générique
private handleError<T>(operation, result?: T) { bien pratique...
  return (error:any) : Observable<T> => {
    console.error(error); // pour afficher l'erreur dans la console
    console.log(operation + ' a échoué ' + error.message);
    return of(result as T);
```

Et pour tester:
- on arrête l’API (on arrête le node server.js qui tournait sur le port 8010)
- On demande à voir le détail d’un assignment
- On n’oublie pas de regarder la console de debug

---

# Ici code nécessaire (pour le catchError, à copier/coller

La méthode à ajouter dans le service :
```html
private handleError<T>(operation: any, result?: T) {
   return (error: any): Observable<T> => {
     console.log(error); // pour afficher dans la console
     console.log(operation + ' a échoué ' + error.message);

     return of(result as T);
   }
};
```
Et la ligne **catchError** à ajouter dans le **pipe(...)**
```html
     catchError(this.handleError<any>('### catchError: getAssignments by id avec id=' + id))
```

---

# Complément sur HttpClient

```ts
      import { HttpClient, HttpHeaders } from '@angular/common/http';
      import { Injectable } from '@angular/core';
З import { Observable, of } from 'rxjs';
      import {Assignment} from '../assignments/assignment.model';
      import { LoggingService } from './logging.service';
      import {catchError, map, tap} from 'rxjs/operators';
      @Injectable({
        providedIn: 'root'
      export class AssignmentsService {
        private HttpOptions = {
          headers: new HttpHeaders({
          'Content-Type': 'application/json'
          })
```

- On peut aussi passer des **HttpOptions** aux requêtes **GET, PUT, POST, DELETE**…
  - Ceci permet d’envoyer des en-têtes HTTP personnalisés,
  - Par exemple pour demander un format de données particulier comme **application/json**, **application/xml**, avec l’en-tête **Content-type**
  - Ou demander une langue particulière,
  - Ou envoyer un en-tête CORS particulier **allow:***  par ex.

![Slide 254](./assets/image232.png)

---
layout: section
---

# Pagination avec Mongoose

---
layout: section
---

# Première étape : peupler la Base avec un grand nombre d’assignments

---

# Premier travail : peupler la BD avec quelques centaines de données

Travail à faire :
- Utiliser un des sites de génération de données dans le document qui propose [les meilleurs outils pour le développeur Web](https://docs.google.com/document/d/1wntGTb5lwBcid9JWUV25t0Q76NevDcuPA-gjn248tD0/edit?usp=sharing) (chercher “générer des données de test en JSON” dans le doc)
- Récupérer les données JSON pour 500 assignments, les mettre dans un fichier data.ts par exemple, dans le répertoire “shared”,
- Modifier le service de gestion des assignments :
  - Importer le fichier data.ts,
  - Ajouter une méthode “peuplerBD()” qui va insérer les 500 assignments,
  - Ajouter dans le composant principal app.component, un bouton “PeuplerBD” qui appelle la méthode précédente du service.
- Vérifier sur mongodb.com que ça marche, que la base a bien été peuplée...

---

# Importer les données json

Il est très facile de transformer les données JSON en variable exportée depuis un fichier **data.ts** :
```ts
const bdInitialAssignments = [
 { id: 1, nom: 'Tresom', dateDeRendu: '5/5/2020', rendu: true },
 { id: 2, nom: 'Zathin', dateDeRendu: '4/27/2021', rendu: true }
 …
]
export { bdInitialAssignments };
```
Et l’import dans le service :
**import** **{ bdInitialAssignments }** **from** **'./data'****;**

---

# Astuce : on peut importer du JSON directement dans un fichier typescript (ne pas faire dans TP)

1 - Dans **tsconfig.app.json** à la racine du projet, on va modifier les options du compilateur typescript pour qu’il accepte les imports de fichiers json:
2 - On suppose qu’on a du JSON dans un fichier assignments.json, on peut l’importer comme cela :
```ts
import * as data from "assignments.json"
```

3 - Exemple de contenu :
```ts
[
    {"id":1,"nom":"Devoir 1","dateDeRendu":"2020-09-08 
	05:06:09","rendu":true},
    {"id":2,"nom":"Devoir 2","dateDeRendu":"2020-04-28 
	18:34:08","rendu":true}
]
```
4 - Exemple d’utilisation après l’import
```ts
 assignmentsJson: any = (data as any).default;

 peuplerBD(){
   for (let i = 0; i < this.assignmentsJson.length; i++) 
   {...}
}
```

```json
{
 "extends": "./tsconfig.json",
 "compilerOptions": {
   "resolveJsonModule": true,
   "outDir": "./out-tsc/app",
   "types": []
 },
```

---

# Version 1 du code pour peupler la base

Version simple et naïve (on ne peut pas être prévenu de quand l’opération est terminée) :

```ts
peuplerBD() {
 bdInitialAssignments.forEach(a => {
     let nouvelAssignment = new Assignment();
     nouvelAssignment.nom = a.nom;
     nouvelAssignment.id = a.id;
     nouvelAssignment.dateDeRendu = new Date(a.dateDeRendu);
     nouvelAssignment.rendu = a.rendu;

     this.addAssignment(nouvelAssignment)
     .subscribe(reponse => {
       console.log(reponse.message);
     })
   })
 }
```

---

# Version 2 du code pour peupler la base

Version permettant d’appeler un subscribe une fois que tous les inserts ont été effectués (utilisation de l’opérateur **forkJoin** de rxjs) :

```html
peuplerBDavecForkJoin():Observable<any> {
   let appelsVersAddAssignment:Observable<any>[] = [];

   bdInitialAssignments.forEach(a => {
     const nouvelAssignment = new Assignment();
     nouvelAssignment.nom = a.nom;
     nouvelAssignment.dateDeRendu = new Date(a.dateDeRendu);
     nouvelAssignment.rendu = a.rendu;

     appelsVersAddAssignment.push(this.addAssignment(nouvelAssignment))
   });

   return forkJoin(appelsVersAddAssignment);
 }
```

```ts
// dans le composant principal
peuplerBD() {
   // version naive et simple
   //this.assignmentsService.peuplerBD();

   // meilleure version :
   this.assignmentsService.peuplerBDAvecForkJoin()
     .subscribe(() => {
       console.log("LA BD A ETE PEUPLEE, TOUS LES ASSIGNMENTS AJOUTES,
       ON RE-AFFICHE LA LISTE");
	// replaceUrl = true = force le refresh, même si
	// on est déjà sur la page d’accueil
// Marche plus avec la dernière version d’angular
       //this.router.navigate(["/home"], {replaceUrl:true});
	// ceci marche….
	window.location.reload();
     })
 }
```

---
layout: section
---

# Deuxième étape : modification du back-end pour gérer la pagination

---

# On va modifier le back-end pour utiliser la pagination

On va utiliser le plugin Mongoose [Aggregate](https://www.npmjs.com/package/mongoose-aggregate-paginate-v2)[Paginate V2](https://www.npmjs.com/package/mongoose-aggregate-paginate-v2) (faites **npm install --save mongoose-aggregate-paginate-v2**) dans le dossier **api** pour ajouter le plugin au projet!
Très peu de modifications sont requises.
Dans la déclaration du modèle Mongoose : 
deux lignes à ajouter !

```ts
> us assignment.js > ...
  let mongoose = require('mongoosei);
  //cours page 222
  let Schema = mongoose.Schema;
  let AssignmentSchema = Schema({
      id: Number,
      dateDeRendu: Date,
      nom: String,
      rendu: Boolean
  //cours page 222
```

---

# On va modifier le back-end pour utiliser la pagination

Et on modifie l’implémentation de la route pour obtenir plusieurs assignments :

```ts
      assignments.js > ...
function getAssignments(req, res){
      var aggregateQuery = Assignment.aggregate();
      Assignment.aggregatePaginate(
            aggregateQuery,
                page: parseInt(req.query.page) || 1,
                limit: parseInt(req.query.limit) || 10,
            (err, assignments) => {
                if (err) {
                res.send(err);
                res.send (assignments);
```

On va devoir passer en paramètres dans l’URL, sous forme de “queries”, la **page** demandée et le nombre d’assignments demandés (**limit**)

---

# Une requête envoyée sur http://localhost:8010/api/assignments renvoie maintenant

![Slide 265](./assets/image236.png)

![Slide 265](./assets/image231.png)

---

# Modification du composant angular qui affiche la liste des assignments

```ts
ngOnInit(): void
  //this.getAssignments();
  //pour gérer la pagination
  subscribe(
    data => {
        this.assignments = data.docs;
        this.totalDocs = data.totalDocs;
        this.nextPage = data.nextPage;
        this.prevPage = data.prevPage;
        this.hasNextPage = data.hasNextPage;
        console.log ("Données reçues");
      }
```

```ts
                assignments.component.ts > AssignmentsCo
export class AssignmentsComponent implements OnInit {
  //pour gérer la pagination
  page:number = 1;
    limit:number = 10;
  totalDocs! : number;
  totalPages!:number;
  nextPage! :number;
  prevPage!:number;
  hasPrevPage!:boolean;
  hasNextPage!:boolean;
```

![Slide 266](./assets/image239.png)

---

# Exercice à faire : faire une GUI de pagination

Dans un premier temps, juste avec des boutons page précédente, page suivante, première page, dernière page, etc. afficher le nombre de documents total, de page total etc. 
Modifiez le template du composant qui affiche la liste des assignments.
Dans un second temps :
- Mettre en grisé (disabled) les boutons si on est sur la première ou dernière page
- Regarder dans Angular Material les widgets de pagination et essayer de les utiliser

---
layout: section
---

# Hébergement sur Render.com

---

# Première étape : hébergement du back end

![Slide 269](./assets/image240.png)

Mettre le projet backend sur GitHub : méthode la plus simple..

- Pour un déploiement le projet doit être sur GitHub (public)
- Il doit être un projet “node” correct (avec  un bon .gitignore)
- Il doit avoir un package.json avec des scripts pour builder (si besoin)

---

# Première étape : hébergement du back end

Vérifiez ensuite que votre projet est bien sur le repository github, et qu’il est correct !

![Slide 270](./assets/image246.png)

---

# Hébergement du back-end sur render.com (suite)

Il faut savoir que quand on déploie une application sur Render.com, ce dernier demandera les commandes à exécuter pour builder le projet (ex: npm install) et pour l’exécuter (ex: node server.js ou npm run start)
**Vous** **devrez donc tester ces commandes localement sur votre machine pour vérifier que cela fonctionne**. Bien regarder les scripts du fichier package.json et vérifier que tous les packages npm sont dans les dépendances et s’assurer qu’il y a :

```json
"scripts": {
    "test': "echo \"Error: no test specified\' && exit 1",
  "build": "npm install",
    "start": "node server.js"
```

---

# Hébergement du back-end sur Render.com (suite)

Pour être bien sûr :
- Effacer le dossier node_modules
- Faire
```bash
npm install
npm run build
npm run start

```
- L’application node doit s’exécuter correctement !
- Une fois cela fait on peut créer une application sur Render.com (en tant que Web Service) et la lier au repo github

---

# Ajout d’une application (1)

![Slide 273](./assets/image256.png)

---

# Ajout d’une application (2)

![Slide 274](./assets/image243.png)

Votre repository est public, donc entrer son URL dans la zone correspondante…

---

# Ajout d’une application (3)

![Slide 275](./assets/image252.png)

Un peu plus bas dans la page, choisissez l’option gratuite et faites “create Web Service”

---

# Ajout d’une application (4)

Ca va ensuite exécuter les commandes de build et d'exécution que vous avez indiquées…
Les logs s’affichent…
Le lien vers l’appli déployée est en haut à gauche. Une fois déployé sans erreur, testez !

![Slide 276](./assets/image255.png)

---

# Hébergement du front-end sur Render.com (suite)

Rappel : lors du déploiement, Render.com exécute  la commande de build et la commande d’exécution que vous aurez indiquées :
- npm install
- npm run build
- npm run start
Jusqu’à présent on utilisait la commande ng serve, qui correspond au mode “développement” d’Angular.
En réalité, cette commande lance un NodeJS qui sert une page index.html générée à la volée….

---

# Hébergement du front-end sur Render.com (suite)

Rappel : lors du déploiement, Render exécute :
```bash
npm run build
npm run start
```
Dans notre cas, exécutons manuellement **npm run build** pour voir ce que cela fait….
...Cela crée un dossier dist qui contient une page HTML et des fichiers JS/CSS minifiés. Tout ce dossier correspond à l’application complète en mode “production”.

```ts
v TP Page principale
          de ltapplication-app
                Angular
        > angur ache
        v dist / assignment-app
                S'Fichiers de l'application
                avicon.Ico
          <> index.htm
        > node_modules
        > src
```

---

# Ajout d’un mini serveur web sous nodeJS pour servir index.html

Nous allons ajouter un fichier **server.js** à la racine du projet
Il s’agit d’un serveur http minimal codé avec NodeJS et le module **npm express**
Il faut par conséquent, pour que Heroku ou Render.com puisse l’exécuter, modifier package.json :
- Ajouter le module express dans les dépendances pour que le npm install installe ce module,
- Personnaliser le script “start” dans le fichier package.json pour qu’il lance “node server.js”
ON VA FAIRE TOUT CELA DANS LE TRANSPARENT SUIVANT !

---

# Ajout d’un mini serveur web sous nodeJS pour servir index.html

- Faire:
  - cd à la racine du projet
```bash
npm install --save express
```
- Modifier dans package.json le script start :

![Slide 280](./assets/image254.png)

---

# A la racine du projet, créer un fichier server.js Code typique à copier/coller dans ce fichier :

```ts
//Install express server
const express = require("express");
const path = require("path");

const app = express();

// Serve only the static files form the dist directory
app.use(express.static(__dirname + "/dist/assignment-app/browser"));

app.get("/*", function (req, res) {
 res.sendFile(path.join(__dirname + "/dist/assignment-app/browser/index.html"));
});
// Start the app by listening on the default Heroku port
app.listen(process.env.PORT || 8081);
```

---

# Puis tester manuellement avant d’essayer de mettre sur Render

- Effacer le dossier **node_modules**
- Faire **npm run build** -> cela doit faire npm install puis ça doit créer le dossier dist avec l’application dedans
- Faire **npm run start**
- Ouvrir [http://localhost:8081](http://localhost:8081) -> cela doit ouvrir la page **dist/index.html** avec l’application dedans… L’appli se lance dans votre navigateur.
- Penser à changer l’URL dans le service de gestion des assignments pour mettre celui de votre back-end sur Render.com

---

# ATTENTION!

Avant de déployer sur render.com, il faut ajouter un fichier **.node-version** à la racine du projet
Ce fichier contiendra la version que vous avez testée localement. Par exemple, **une seule ligne avec 16.14.0 dedans**!
La commande ng build appelée par npm run build a sorti une erreur quand j’ai déployé : nodeJS trop ancien !!!! Du coup, si le fichier .node-version est présent, render.com installe la version requise.

---
layout: section
---

# Bonus : DataTable, Infinite Scrolling

---

# Using an Angular Material Table along with Pagination widget

Check the [Angular Material Table documentation](https://material.angular.io/components/table/overview), and check the very first example source code. “datasource” will be your assignment array. Adapt the code.
[Video from 2023](https://youtu.be/n332ACkF8BY?si=JD2bePzWSDUkkfe_&t=4303) showing how to use Angular data Tables along with the Paginator widget.
Live coding!

---

# Infinite Scrolling

Infinite scrolling: you scroll the page and when you reach the end, it automatically sends a new request to the server, which retrieves new data, and you can continue scrolling.
See the [Angular scrolling doc here](https://material.angular.io/cdk/scrolling/overview), and also [a tutorial](https://zoaibkhan.com/blog/create-a-fast-infinite-scrolling-list-in-angular/) showing how you can further improve things by adding new data to the list of assignments, which you fetch from the database as you scroll...  LIVE CODING VERSION : check [this video I made in 2023](https://www.youtube.com/watch?v=n332ACkF8BY)
**APPARENTLY, THERE IS A MORE MODERN WAY TO DO THAT (CHECK ANGULAR DOC LINK ABOVE, AND SCROLL DOWN TO “WITH DATASOURCE”...**
