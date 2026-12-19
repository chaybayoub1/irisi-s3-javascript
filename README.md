# JavaScript : apprendre en pratiquant

Exercices du module **Développement Web Front End**.
Méthode : théorie d'abord, puis exercices (HTML/CSS fournis, JavaScript écrit à la main), puis correction.

## Structure

```
.
└── Exercices/
    └── Ex1/ ... Ex41/    index.html + style.css + script.js
```

## Exercices

| Exercice | Sujet                       | Notions                                                                                                                                                          |
| -------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ex1      | Modifier une page           | `getElementById`, `innerHTML`, `style`, `display`                                                                                                                |
| Ex2      | Test JS Output              | `innerHTML` vs `innerText`, `console.log`, `alert`, `document.write`                                                                                             |
| Ex3      | Carte produit               | syntaxe, `const` / `let`, calcul d'un total, erreur de réaffectation                                                                                             |
| Ex4      | Comparateur de notes        | opérateurs arithmétiques et de comparaison, ternaire                                                                                                             |
| Ex5      | Fiche étudiant              | `??`, `\|\|`, `?.` (valeurs par défaut, objet sans adresse)                                                                                                      |
| Ex6      | Mention de l'étudiant       | `if / else if / else`, ternaire, validation d'une saisie (champ vide, note hors limites)                                                                         |
| Ex7      | Horaires de la bibliothèque | `switch` (cases groupés), `&&` / `\|\|`, validation de l'heure                                                                                                   |
| Ex8      | Table de multiplication     | boucle `for`, construction de HTML avec des template strings, accumulateur                                                                                       |
| Ex9      | Analyse de notes            | `for...of`, `continue`, `break`, `typeof`, `0` est une note valide                                                                                               |
| Ex10     | Doubler un capital          | boucle `while`, valider avant de boucler (éviter la boucle infinie), ternaire                                                                                    |
| Ex11     | Formatage de nom            | `trim`, `split`, `slice`, `toUpperCase` / `toLowerCase`, template strings                                                                                        |
| Ex12     | Force du mot de passe       | `for...of` sur une chaîne, `includes`, ternaire, pas de `trim` (les espaces comptent)                                                                            |
| Ex13     | Analyse de texte            | `split`, `indexOf(texte, début)` dans un `while`, recherche insensible à la casse                                                                                |
| Ex14     | Facture avec TVA            | `Number()`, `Number.isNaN`, `Number.isInteger`, `toFixed(2)`, validation en cascade (vide, non numérique, hors limites)                                          |
| Ex15     | Convertisseur de bases      | `toString(2 / 8 / 16)`, `parseInt(texte, 2)`, opérateurs bit à bit `&` et `>>` (parité, bits à 1)                                                                |
| Ex16     | Factorielle                 | `Number` vs `BigInt` (`1n`, `BigInt(i)`), `Number.isSafeInteger`, limites de précision                                                                           |
| Ex17     | Calcul de la moyenne        | fonctions : paramètre rest `...notes`, `return` anticipés (mention), fonctions sans accès au DOM                                                                 |
| Ex18     | Opérations sur un nombre    | déclaration / expression / fléchée, callbacks, wrapper `() => traiter(...)`, nom de fonction (`name`)                                                            |
| Ex19     | Calcul du total             | paramètres par défaut, `undefined` pour les déclencher, `return` d'un objet, destructuration                                                                     |
| Ex20     | Minuteur                    | `setInterval` / `clearInterval`, identifiant gardé hors de la fonction, démarrer / pause / réinitialiser sans doubler le minuteur, `padStart` (MM:SS)            |
| Ex21     | Notification temporaire     | `setTimeout` + `setInterval` ensemble, annuler les anciens timers avant d'en relancer (`clearTimeout` + `clearInterval`)                                         |
| Ex22     | Fiche étudiant              | objet `const` modifié de l'intérieur, crochets avec une clé dans une variable (`delete etudiant[cle]`), `Object.hasOwn` (pas `in`), `for...in`, `JSON.stringify` |
| Ex23     | Compte bancaire             | méthodes et `this`, solde gardé dans l'objet, `bind` pour passer une méthode à `addEventListener`                                                                |
| Ex24     | Registre d'étudiants        | fonction constructeur et `new`, méthodes sur `prototype` (partagées), statistiques avec une boucle `for`                                                         |
| Ex25     | Comparateur let / var       | `for (let ...)` contre `for (var ...)` avec `setTimeout` (1, 2, 3 contre n + 1 répété), annuler les anciens timers                                               |
| Ex26     | Chasse aux bugs de portée   | zone morte, faute de frappe qui crée une globale, `var` dans une boucle, `let` qui masque la globale, `"use strict"`                                             |
| Ex27     | Panier                      | fonctions imbriquées sans paramètre, `const` global, `"use strict"`, `switch`, objet renvoyé et déstructuré                                                      |
| Ex28     | Écart entre deux dates      | `new Date("AAAA-MM-JJ")` (minuit UTC), différence en millisecondes, `Math.round`, `getUTC*`, pluriel, tableaux `jours` et `mois`                                 |
| Ex29     | Ajouter une durée           | fonction `ajouter` qui renvoie une **nouvelle** date, `setUTCDate` / `setUTCMonth`, fin de mois ramenée au dernier jour, `toLocaleDateString`                    |
| Ex30     | Fiche d'un mois             | jour 0 = dernier jour du mois précédent (`Date.UTC(annee, m, 0)`), année bissextile sans `%`, `getUTCDay`, samedis et dimanches comptés                          |
| Ex31     | Notes de la classe          | `push`, `pop`, `length = 0` pour vider un `const`, `map`, `filter`, `reduce`, `Math.max(...notes)`, tri numérique sur une copie (`toSorted`)                     |
| Ex32     | Annuaire d'étudiants        | tableau d'objets, `some`, `findIndex` + `splice`, `sort` par note puis par nom (`localeCompare`), affichage avec `replaceChildren`                               |
| Ex33     | Analyseur de texte          | `split`, `filter`, `indexOf` pour les doublons, `reduce` (plus long, plus fréquent), `sort` + `localeCompare`, copie `[...mots].reverse()`                       |
| Ex34     | Mots-clés uniques           | `Set` (`add`, `has`, `delete`, `clear`, `size`), import en vrac (doublons comptés avec `size`), ordre d'insertion, copie triée `[...tags].sort(...)`             |
| Ex35     | Comparateur de groupes      | groupes en `Set`, `union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isDisjointFrom` (ES2025), relation entre deux ensembles           |
| Ex36     | Stock de la boutique        | `Map` (`has`, `get`, `set`, `delete`, `clear`, `size`), parcours `for (const [produit, qte] of stock)`, cumul de quantités, `Object.fromEntries`, plus gros stock|
| Ex37     | Résultats par filière       | `Map.groupBy`, `new Map` des moyennes, parcours `for (const [filiere, liste] of groupes)`, moyenne `toFixed(2)`, meilleur avec `reduce`, `Object.fromEntries`    |
| Ex38     | Tickets de la clinique      | générateur infini `function*` + `yield`, `next()`, `Map` de générateurs (un par service), `padStart`, file d'attente (`push`, `shift`)                           |
| Ex39     | Pagination par générateur   | `function*` + `yield` avec `slice`, navigation page par page avec `next()` (`done`), `[...decouper(...)]` pour tout afficher, dernière page plus courte          |
| Ex40     | Statistiques de notes       | `Math.min(...)`, `Math.max(...)` (spread), `Math.sqrt`, `Math.abs`, `Math.sign`, écart-type, arrondi `Math.round(x * 100) / 100` (nombre, pas `toFixed`)         |
| Ex41     | Tirage au sort              | `Math.random()`, `entierAleatoire(min, max)` (bornes incluses), `Math.floor`, mélange Fisher-Yates (copie + échange par déstructuration), un tirage par action   |

## Points clés retenus

### Général (valable pour tous les exercices)

- Une valeur lue dans un formulaire est une **chaîne** : la convertir avec `Number()` avant de calculer.
- Valider la saisie **avant** de calculer, et sortir tôt avec `return`.
- Un champ vide donne `Number("")` = `0` : tester `=== ""` **avant** de convertir.
- `0` est une valeur valide : utiliser `??` plutôt que `||` pour une valeur par défaut.
- Attention aux limites : `<` ou `<=`, et le cas de l'égalité.
- Effacer les anciens résultats et messages d'erreur au début de chaque clic.
- Toujours comparer avec `===` et `!==`.

### Parties 1 à 3 : DOM et affichage

- `textContent` et `innerText` affichent du **texte brut** ; `innerHTML` et `document.write()` **interprètent le HTML**.
- Pour afficher un texte saisi par l'utilisateur, utiliser `textContent` (jamais `innerHTML`) : sinon risque d'injection de code (XSS).
- Même pour une liste : construire des `<li>` avec `innerHTML` et un prénom ou un nom saisi laisse passer du HTML (`<img src=x onerror=...>`). La bonne façon passe par `createElement` + `textContent` (à voir avec le DOM). Sans texte saisi (des nombres calculés), `innerHTML` ne pose pas de problème.
- Un script externe se charge avec `<script src="script.js" defer></script>`.

### Partie 4 : syntaxe, variables et types

- `let` peut être réaffectée ; `const` non, et elle exige une valeur dès la déclaration. Le **contenu** d'un tableau ou d'un objet `const` reste modifiable (`push`).
- Un nom de variable ne commence pas par un chiffre, ne contient pas de tiret, n'est pas un mot réservé (`class`) et respecte la casse (`_` et `$` sont autorisés).
- Hoisting : `var` existe avant sa ligne avec la valeur `undefined` ; `let` et `const` sont en **zone morte** : `ReferenceError`.
- Une variable jamais déclarée donne `ReferenceError`.
- `typeof null` vaut `"object"` (erreur historique) ; les tableaux et objets aussi ; `typeof NaN` vaut `"number"`.

### Partie 5 : opérateurs

- `+` concatène dès qu'un opérande est une chaîne (`"5" + 3` donne `"53"`, mais `"5" - 3` donne `2`). L'évaluation va de gauche à droite : `1 + 2 + "3"` donne `"33"`.
- `==` convertit les types, `===` compare type **et** valeur. `null == undefined` est vrai, et `NaN` n'est égal à rien, pas même à lui-même.
- Priorité : `**` avant `*` `/` `%`, avant `+` `-`. `a++` renvoie l'ancienne valeur, `++a` la nouvelle.
- `??` ne remplace que `null` et `undefined` ; `||` remplace toute valeur falsy (`0 || 10` donne `10`).
- `?.` évite l'erreur sur un objet `null` ou `undefined` (le résultat est `undefined`).
- Affectations combinées : `||=`, `&&=`, `??=`.

### Partie 6 : conditions

- Valeurs **falsy** : `0`, `""`, `NaN`, `null`, `undefined`, `false`. Sont **truthy** : `"0"`, `"false"`, `[]`, `{}`.
- `if (x = 5)` est une affectation (toujours truthy), pas une comparaison.
- `switch` compare en **strict** (`===`) et, sans `break`, enchaîne les cases suivants (fallthrough). On peut grouper des cases.
- `&&` passe avant `||`. Loi de De Morgan : `!(A && B)` équivaut à `!A || !B`.
- Ternaire : pratique, mais lisible seulement s'il n'est pas trop imbriqué.

### Partie 7 : boucles

- Avec `let`, la variable d'un `for` n'existe que dans la boucle.
- `for...of` parcourt les **valeurs** (tableaux, chaînes ; un objet simple donne `TypeError`), `for...in` parcourt les **clés** (des chaînes : `"0"`, `"1"`...).
- `break` sort de la boucle la plus interne, `continue` passe au tour suivant. `do...while` s'exécute au moins une fois.
- Dans un `while`, la variable de la condition doit évoluer, sinon la boucle est infinie.
- `finally` s'exécute toujours, même après un `return` dans le `try`.

### Partie 8 : chaînes de caractères

- Une chaîne est **immuable** : `trim`, `toUpperCase`, `replace`... renvoient une nouvelle chaîne, il faut la réaffecter (`s = s.trim()`).
- `slice` accepte des indices négatifs (`"Marrakech".slice(-4, -1)` donne `"kec"`).
- `replace` ne change que la 1re occurrence, `replaceAll` les change toutes.
- `split` et `join` : `"".split(" ")` donne `[""]` (longueur 1, pas 0).
- `indexOf` renvoie `-1` si rien n'est trouvé : comparer avec `!== -1` (ou utiliser `includes`), car `0` est falsy.
- Mettre les deux textes en minuscules avant de comparer pour ignorer la casse.
- Template strings : `${expression}`. Attention à l'ordre : `"3" + 4 + 5` donne `"345"`, mais `3 + 4 + "5"` donne `"75"`.

### Partie 9 : nombres, bits et BigInt

- `0.1 + 0.2 !== 0.3` (IEEE-754) : comparer avec une tolérance (`Number.EPSILON`) ou arrondir. `toFixed` renvoie une **chaîne**.
- `Number("")`, `Number(" ")` et `Number(null)` valent `0` ; `Number(undefined)` vaut `NaN`.
- `parseInt("08 jours")` lit le début et donne `8`, `parseFloat("1.5.3")` donne `1.5` ; `Number("8 jours")` donne `NaN`.
- `isNaN("abc")` convertit d'abord (vrai), `Number.isNaN("abc")` est faux. `Number.isInteger("5")` est faux.
- Au-delà de `Number.MAX_SAFE_INTEGER` (2^53 - 1), les entiers ne sont plus exacts.
- Conversion de base : `n.toString(2)`, `parseInt(texte, 2)`.
- Opérateurs bit à bit (sur 32 bits) : `&`, `|`, `^`, `~`, `<<`, `>>`. `~x` vaut `-(x + 1)`. Parité : `(n & 1) === 0`, avec les parenthèses (`n & 1 === 0` se lit `n & (1 === 0)`).
- **BigInt** : suffixe `n`, calcul exact, mais pas de mélange avec `Number` (`5n + 1` donne `TypeError`). `BigInt(1.5)` donne `RangeError`, `5n / 2n` donne `2n`, et `BigInt(9007199254740993)` est déjà imprécis (passer par une chaîne).

### Résumé partie 2, chapitre 1 : les fonctions

- Les parenthèses **exécutent** la fonction. Pour un événement ou un timer, passer le **nom sans `()`** (ou un wrapper `() => f("x")`). Une IIFE s'exécute tout de suite.
- Valeur par défaut d'un paramètre : appliquée **seulement si** l'argument vaut `undefined` (pas pour `null` ni `""`). Argument manquant = `undefined`, argument en trop = ignoré.
- Paramètre rest `...nom` : dernier paramètre, c'est un vrai tableau. `arguments` (fonctions classiques seulement) ressemble à un tableau mais n'en est pas un.
- Les primitives sont passées **par valeur**, les objets et tableaux **par référence** : modifier leur contenu agit sur l'original, mais réaffecter le paramètre ne change rien à l'extérieur.
- `return` renvoie la valeur et arrête la fonction. Sans `return`, le résultat est `undefined`. Ne jamais passer à la ligne juste après `return`. Pour renvoyer plusieurs valeurs : un objet, récupéré par destructuration.
- Une **déclaration** (`function f() {}`) est remontée entièrement ; une **expression** (`const f = function () {}`) ne l'est pas : `ReferenceError` avec `const`, `TypeError: f is not a function` avec `var`.
- Fonction fléchée : `return` implicite sans accolades ; avec `{ }` il faut écrire `return` ; pour renvoyer un objet, `() => ({ a: 1 })`. Parenthèses obligatoires pour 0 ou 2+ paramètres.
- Une fléchée n'a ni `arguments` ni `new` ni hoisting : idéale pour les callbacks courts.

### Résumé partie 2, chapitre 2 : les timers

- `setTimeout(fn, ms)` exécute `fn` **une seule fois** après `ms` millisecondes ; `setInterval(fn, ms)` la répète toutes les `ms`, **sans fin**, tant qu'on ne l'arrête pas. `1000` ms = 1 s.
- Les deux renvoient un **identifiant** à garder dans une variable pour pouvoir arrêter le timer : `clearTimeout(id)` ou `clearInterval(id)`. Déclarer cette variable **en dehors** de la fonction du clic (portée), sinon le bouton Stop ne la voit pas (`ReferenceError`).
- Passer la fonction **sans parenthèses** (`setTimeout(afficher, 1000)`) ou avec une fléchée (`() => afficher("x")`) : `setTimeout(afficher(), 1000)` l'exécute tout de suite.
- Un timer ne bloque pas le code : `setTimeout(f, 0)` s'exécute **après** la fin du code en cours. Le délai est un minimum, pas une garantie exacte.
- `clearInterval` empêche les tours suivants, mais le tour en cours se termine.
- Avant de relancer un `setInterval`, arrêter le précédent avec `clearInterval`, sinon plusieurs tournent en même temps (le compteur avance 2 fois plus vite).
- Compte à rebours : `temps--` puis arrêter avec `if (temps <= 0)` (plus sûr que `=== 0`).
- Un seul minuteur à la fois : garder l'identifiant dans une variable (`null` quand il est arrêté) et refuser de démarrer si `minuteur !== null`.
- `setInterval` attend un premier intervalle avant le 1er tour : pour afficher tout de suite (horloge), appeler la fonction une fois, puis lancer le timer.

### Résumé partie 2, chapitre 3 : les objets

- Un objet regroupe des paires `clé: valeur` (les **propriétés**) entre `{ }`. Une valeur peut être un nombre, un tableau, un autre objet ou une fonction. Avec `const`, la variable désigne toujours **le même objet**, mais on peut modifier, ajouter ou supprimer ses propriétés (`obj = {}` donnerait une `TypeError`).
- Lire une propriété : `obj.cle` (nom fixe) ou `obj["cle"]`. Les **crochets sont obligatoires** avec une clé dans une variable (`obj[cle]`) ou une clé avec espace ou tiret (`obj["date-naissance"]`). `obj.cle` cherche une propriété nommée littéralement « cle ».
- Une propriété qui n'existe pas donne `undefined` (pas d'erreur), mais lire une propriété **de** `undefined` (`obj.telephone.indicatif`) donne une `TypeError`.
- Modifier / ajouter : `obj.age = 21`. Supprimer : `delete obj.age`. Tester : `"age" in obj` (compte aussi les propriétés héritées : `"toString" in obj` est `true`) ou `Object.hasOwn(obj, "age")` (propriétés propres seulement).
- Raccourci `{ prenom, age }` pour `{ prenom: prenom, age: age }`. Déstructuration : `const { nom, filiere } = obj` (une propriété absente donne `undefined`).
- Une **méthode** est une propriété dont la valeur est une fonction. On l'appelle **avec** `()` : `compte.deposer(500)`. `compte.retirer` sans parenthèses ne l'exécute pas, c'est juste la fonction.
- `this` dépend de **la façon dont la fonction est appelée**, pas de l'endroit où elle est écrite. Dans `objet.methode()`, `this` est ce qui se trouve **avant le point**. Fonction appelée seule : `window` (ou `undefined` en mode strict). Gestionnaire d'événement (`function`) : l'élément cliqué. `call()` / `bind()` imposent le `this`.
- Une **fléchée** n'a pas son propre `this` : elle prend celui du code qui l'entoure. À **éviter comme méthode** d'un objet (`this.prenom` donne `undefined`), mais pratique **dans** une méthode, pour un callback (`this.membres.map(m => ... this.nom)`). Un `function` classique dans ce callback perd le `this`.
- Une méthode **détachée** perd son objet : `const f = compte.deposer; f(100)` n'a plus de `this` correct (hors mode strict, elle écrit dans l'objet global et donne `NaN` ; en mode strict, `TypeError`). Même problème en passant `obj.methode` comme callback : utiliser `obj.methode.bind(obj)`.
- Afficher un objet : `"Voiture : " + voiture` donne `[object Object]`. Afficher propriété par propriété, boucler avec `for...in` ou `Object.entries()`, ou convertir avec `JSON.stringify(obj)` (ignore les méthodes et les `undefined`). `JSON.parse` fait l'inverse, mais le texte doit être du JSON strict (clés entre guillemets doubles). `localStorage` ne stocke que du texte, d'où `stringify` / `parse`.
- Clé tapée par l'utilisateur : la tester avec `Object.hasOwn(obj, cle)` (et non `in`, sinon `"toString"` passe), puis `delete obj[cle]` avec les crochets.
- Garder l'état **dans l'objet** (`this.solde`, `this.historique`) et faire relire l'affichage depuis l'objet, plutôt que d'avoir une variable `solde` à côté.
- Un affichage doit suivre l'ordre demandé : une liste d'historique va de l'opération la plus **ancienne** à la plus récente (boucle `for` de `0` à `length - 1`).
- Un état "vide" doit s'afficher pareil au chargement et après un "Vider" : réutiliser la même fonction `afficher()` au lieu de remettre les textes à la main.
- Un objet est une **référence** : après `const b = a`, modifier `b` modifie aussi `a` (même objet), et `{} === {}` est `false` (deux objets différents).
- **Constructeur** : fonction avec une majuscule, appelée avec `new` (`new Etudiant("Ayoub", "CHAYB", 16)`). `new` crée un objet vide, exécute le constructeur avec `this` = cet objet, puis le renvoie. Sans `new` : `this` = `window` (on pollue l'espace global et la fonction renvoie `undefined`), ou `TypeError` en mode strict. Une fléchée ne peut pas être un constructeur.
- Ajouter une propriété à **un seul** objet : `e1.age = 20`. À **tous** les objets du modèle : `Etudiant.prototype.filiere = "IRISI"`. `Etudiant.age = 20` ne touche aucun objet. `for...in` voit aussi les propriétés ajoutées au prototype, pas `Object.keys`.
- `class` est l'écriture moderne du constructeur : `constructor(...)` + méthodes partagées par tous les objets. Une classe appelée sans `new` donne une `TypeError`.

### Résumé partie 2, chapitre 4 : la portée

- Trois portées : **globale** (tout le script), **de fonction** (variables et paramètres, visibles seulement dans la fonction) et **de bloc** (les `{ }` d'un `if` ou d'un `for`, pour `let` et `const` seulement). Les variables locales sont recréées à chaque appel et disparaissent à la fin.
- Pour trouver un nom, JavaScript cherche dans la portée courante puis remonte vers l'extérieur, selon l'endroit où la fonction est **écrite** (pas celui d'où on l'appelle). Une variable locale de même nom **masque** celle de l'extérieur sans la modifier. Une fonction lit la variable **au moment de l'appel**, pas au moment où elle est écrite.
- Affecter une variable jamais déclarée (`compteru = compteur + 1`, faute de frappe) crée une **globale** en silence : c'est le piège classique. À l'inverse, `let compteur = 0` écrit dans une fonction crée une **nouvelle** variable locale : le "reset" ne remet pas à zéro la globale.
- `var` ignore les blocs (mais pas les fonctions), `let` et `const` restent dans leur bloc. Boucle + `setTimeout` : `for (var i ...)` partage **un seul** `i`, qui vaut `n + 1` quand les callbacks s'exécutent (`4, 4, 4`) ; `for (let i ...)` crée un `i` par tour (`1, 2, 3`).
- Hoisting : `var` est remonté et vaut `undefined` avant sa ligne. `let` et `const` sont en **zone morte** : `ReferenceError` si on les lit avant leur déclaration (c'est le moment de l'exécution qui compte, pas la place dans le fichier). Une déclaration `function` est remontée entièrement ; `var f = function () {}` donne une `TypeError` si on l'appelle avant, un `const` fléché une `ReferenceError`.
- Une fonction écrite plus haut peut lire un `const` déclaré plus bas, à condition d'être **appelée après** son initialisation (`calculerTva` lit `remise`).
- Fonctions imbriquées : une fonction interne lit directement les variables et paramètres de la fonction qui la contient, sans les recevoir en paramètre (`calculerRemise()` voit `sousTotal` et `code`).
- Mode strict : `"use strict";` doit être la **première instruction** (sinon il est ignoré). Il transforme les variables non déclarées en `ReferenceError`, interdit les paramètres en double, `delete x` et les mots réservés (`public`), et donne `this = undefined` dans une fonction appelée seule. Classes et modules sont stricts automatiquement. Une faute de frappe devient une erreur visible au lieu d'un bug silencieux.
- Par défaut `let`, `const` quand la valeur ne change pas, éviter `var`. `const` interdit de **réaffecter** : `for (const i = 0; i < 3; i++)` affiche `0` puis lève une `TypeError` au premier `i++`.
- Chasser un bug : lire l'erreur de la console (elle donne la ligne), corriger par le **plus petit changement**, et noter en commentaire ce qui n'allait pas et pourquoi la correction marche.
- Un timer lancé ne s'arrête pas tout seul : pour relancer proprement, garder les identifiants dans un tableau et appeler `clearTimeout` sur chacun avant la nouvelle série.
- Les montants sont arrondis **à l'affichage** (`toFixed(2)`), pas dans les calculs. `Math.round(TVA * 100)` évite d'afficher `20.000000000000004`.

### Résumé partie 2, chapitre 5 : les dates

- Un objet `Date` compte des **millisecondes** depuis le 1er janvier 1970 UTC. Les mois vont de **0 à 11** (`0` = janvier), `getDate()` donne le jour du mois (1 à 31) et `getDay()` le jour de la semaine (`0` = dimanche, d'où un tableau `jours` qui commence par `"dimanche"`).
- `new Date("2026-12-08")` (date seule, format ISO) est lue à **minuit UTC** ; avec une heure (`"2026-12-08T00:00"`) elle est lue à l'heure **locale**. Pour une date qui vient d'un `<input type="date">`, on lit donc avec les méthodes `getUTC*` (`getUTCDate`, `getUTCMonth`, `getUTCDay`...) pour ne pas dépendre du fuseau de l'ordinateur.
- Soustraire deux dates donne un nombre de **millisecondes** : `(fin - debut) / MS_PAR_JOUR` avec `MS_PAR_JOUR = 24 * 60 * 60 * 1000`, puis `Math.round` pour éviter les écarts d'un jour dus à l'heure d'été. `Math.abs` donne l'écart, le signe donne le sens (fin avant ou après le début).
- Pluriel : `n > 1 ? "s" : ""`, donc `0 jour` et `1 jour` restent au singulier.
- Les méthodes `set*` **modifient la date en place**. Pour garder l'originale, copier d'abord avec `new Date(date)` : la fonction `ajouter` renvoie une nouvelle date et ne touche pas celle reçue.
- `Date` **corrige les dépassements** : `setUTCDate(getUTCDate() + 45)` passe au mois suivant tout seul, et le jour `0` d'un mois est le **dernier jour du mois précédent**. `new Date(Date.UTC(annee, m, 0)).getUTCDate()` donne donc le nombre de jours du mois `m` (de 1 à 12), sans tableau de longueurs.
- Année bissextile sans `%` : février compte 29 jours, donc `nombreDeJours(annee, 2) === 29`.
- Piège de la fin de mois : 31 janvier + 1 mois déborde sur mars. Solution : mémoriser le jour, passer au jour `1`, changer le mois, puis remettre `Math.min(jour, dernierJourDuMois)`. Ajouter des années revient à ajouter `n * 12` mois.
- Affichage : soit des tableaux `jours` et `mois` écrits à la main (Ex28, Ex30), soit `toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })` (Ex29). Sans `timeZone: "UTC"`, la date peut afficher la veille.
- Une date saisie dans un `<input type="date">` est une chaîne vide quand rien n'est choisi : tester `=== ""` avant de créer la `Date`, sinon on obtient `Invalid Date`.

### Résumé partie 2, chapitre 6 : les tableaux

- Un tableau est indexé à partir de **0** : `length` vaut le dernier indice + 1, `t.at(-1)` donne le dernier élément (`t[-1]` donne `undefined`). Écrire `t[10] = "x"` loin de la fin agrandit `length` et laisse des **trous** (cases vides qui valent `undefined`).
- Pas de tableau associatif : `t["nom"] = "x"` ajoute une **propriété** à l'objet, mais `length` ne change pas. `new Array(3)` crée 3 cases vides, alors que `[3]` est un tableau qui contient le nombre 3.
- Méthodes qui **modifient** le tableau : `push`, `pop`, `unshift`, `shift`, `splice`, `sort`, `reverse`. Méthodes qui renvoient du **nouveau** sans toucher l'original : `slice`, `concat`, `map`, `filter`, `join`, `toSorted`, `toReversed`, `toSpliced`. `push` et `unshift` renvoient la nouvelle longueur, `pop` et `shift` renvoient l'élément retiré.
- `const b = a` ne copie rien : `a` et `b` désignent le **même** tableau (alias). Pour une vraie copie : `[...a]` ou `a.slice()`. C'est ce qui permet de trier ou d'inverser sans abîmer les données (`[...mots].reverse()`, `notes.toSorted(...)`).
- Un tableau `const` ne peut pas être **réaffecté**, mais son contenu reste modifiable (`push`, `t[0] = 9`, `t.length = 0`). Pour le vider : `notes.length = 0` (Ex31).
- Rechercher : `indexOf` et `findIndex` renvoient `-1` si rien n'est trouvé, `find` renvoie `undefined`, `includes` répond `true` ou `false` (et trouve `NaN`, pas `indexOf`), `some` et `every` répondent par un booléen. `findIndex` + `splice(index, 1)` supprime un objet (Ex32), `some` détecte un doublon.
- `sort()` sans argument compare des **textes** : `[1, 100, 25, 5].sort()` donne `1, 100, 25, 5`. Pour les nombres : `(a, b) => a - b` (décroissant : `b - a`). Pour du texte accentué : `a.localeCompare(b, "fr")` (`école` avant `zoo`). `sort` modifie le tableau et il est stable : deux éléments à égalité gardent leur ordre.
- `forEach` renvoie `undefined`, `map` renvoie un tableau de même taille (avec des accolades, il faut écrire `return`), `filter` garde les éléments dont le callback est vrai. `reduce` a besoin d'une **valeur initiale** : sur un tableau vide, sans elle, c'est une `TypeError`.
- `Math.max(...t)` étale le tableau en arguments. Sur un tableau vide, `Math.max()` donne `-Infinity` : gérer ce cas à part (affichage `-` dans Ex31).
- Pour trouver le plus grand ou le plus fréquent avec `reduce`, comparer avec `>` **strict** : en cas d'égalité, on garde le premier rencontré (Ex33). Pour supprimer les doublons : `mots.filter((mot, i) => mots.indexOf(mot) === i)` garde la première apparition de chaque mot.
- `texte.split(" ")` donne des mots vides quand il y a plusieurs espaces ; après `trim()`, `split(/\s+/)` coupe sur n'importe quelle suite d'espaces.
- Afficher une liste : `tableau.map(...).join("")` dans `innerHTML`, ou créer des `<li>` avec `textContent` puis `replaceChildren(...lignes)` : le texte saisi est alors affiché tel quel, sans être lu comme du HTML (Ex32).

### Résumé partie 3, chapitre 1 : les Set

- Un `Set` est une collection de valeurs **uniques**, gardées dans l'**ordre d'insertion**. Il n'a pas d'indice (`set[0]` donne `undefined`) et sa taille se lit avec `size`, pas `length`. `new Set(tableau)` le remplit, et `[...new Set(tableau)]` supprime les doublons d'un tableau.
- L'égalité est **stricte** : `1` et `"1"` sont deux valeurs. Deux objets identiques en apparence sont aussi deux valeurs (on compare des références). `NaN` est le seul cas particulier : le `Set` le considère égal à lui-même.
- `add` renvoie le `Set` (on peut enchaîner) et ignore un doublon. `has` répond `true` ou `false`. `delete` renvoie `true` si la valeur existait : `if (!tags.delete(mot))` retire **et** détecte « introuvable » en une seule instruction (Ex34). `clear` vide le `Set` sans le réaffecter, donc compatible avec `const`.
- Un `Set` n'a pas de `map`, `filter` ni `sort` : on passe par un tableau, par exemple `[...tags].sort(...)`. C'est une **copie**, l'ordre d'insertion du `Set` reste intact. Un mot retiré puis rajouté revient donc **en dernier** dans la liste affichée.
- `forEach` d'un `Set` reçoit `(valeur, valeur, set)` : il n'y a pas d'indice. `values()` et `keys()` font la même chose, `entries()` donne des paires `[valeur, valeur]`. `for...of` fonctionne (et accepte `break`).
- Compter les doublons d'un import : comparer `size` **avant** et **après** les `add`. Ce qui n'a pas augmenté est un doublon, y compris ceux qui apparaissent deux fois dans la liste importée (Ex34).
- Opérations ensemblistes (ES2025) : `A.union(B)`, `A.intersection(B)`, `A.difference(B)`, `A.symmetricDifference(B)` renvoient un **nouveau** `Set`, et `isSubsetOf`, `isSupersetOf`, `isDisjointFrom` un booléen. Les originaux ne changent pas. `difference` n'est **pas symétrique** : `A.difference(B)` et `B.difference(A)` sont deux résultats différents.
- Ces méthodes demandent un navigateur récent (Chrome et Edge 122+, Firefox 127+, Safari 17+). Sur un navigateur ancien, l'équivalent est `new Set([...A].filter(x => B.has(x)))`.
- L'ensemble vide est inclus dans **tous** les ensembles. Pour décrire la relation entre A et B (Ex35), l'ordre des tests compte : identiques (`isSubsetOf` dans les deux sens), puis inclus, puis `isDisjointFrom`, et enfin « se chevauchent ».
- Un `WeakSet` ne contient que des **objets**, qu'il garde de façon « faible » : si plus rien d'autre ne référence l'objet, le ramasse-miettes peut le supprimer. Il n'a que `add`, `has` et `delete` (ni `size`, ni parcours). Il sert à marquer des objets (« déjà traité ») sans les empêcher d'être libérés.
- Avec plusieurs boutons qui affichent des messages, appeler une fonction `effacerMessages()` au **début** de chaque action : un ancien message d'erreur ou d'information ne reste jamais à l'écran à côté du nouveau résultat (Ex34).

### Résumé partie 3, chapitre 2 : les Map

- Une `Map` est une collection de paires `clé → valeur`. Contrairement à un objet, ses clés peuvent être de **n'importe quel type** (nombre, objet, booléen), l'ordre d'insertion est garanti, la taille se lit avec `size` et on la parcourt directement. `new Map([["café", 8], ["thé", 6]])` la crée à partir d'un tableau de paires `[clé, valeur]`.
- `set(clé, valeur)` ajoute ou remplace et renvoie la `Map` (on peut enchaîner). `get` renvoie `undefined` si la clé est absente, `has` répond `true` ou `false`, `delete` renvoie un booléen, `clear` vide tout. Si une valeur peut être `undefined`, tester avec `has` et non avec `get`.
- Piège : `map["x"] = 5` crée une **propriété d'objet**, pas une entrée de la `Map` (elle n'apparaît ni dans `size` ni dans le parcours). Toujours passer par `set` et `get`.
- Parcours : `for (const [cle, valeur] of map)` donne des paires `[clé, valeur]`. Dans `forEach`, la **valeur vient en premier** : `map.forEach((valeur, cle) => ...)`. `keys()`, `values()` et `entries()` renvoient des itérateurs : `[...map.values()]` donne un tableau, sur lequel `map`, `filter` et `reduce` fonctionnent (`Math.max(...map.values())`).
- Conversions : `Object.fromEntries(map)` donne un objet, `new Map(Object.entries(obj))` donne une `Map`. En passant par un objet, les clés deviennent des **chaînes** (`1` devient `"1"`, donc `get(1)` ne trouve plus rien). `JSON.stringify(map)` renvoie `{}` : convertir d'abord avec `Object.fromEntries`.
- `Map.groupBy(tableau, fn)` (ES2024) regroupe les éléments selon la clé calculée par `fn` et renvoie une `Map` `clé → tableau d'éléments`. Une clé absente donne `undefined` avec `get`. Les clés peuvent être de tout type, par exemple des booléens.
- Une clé objet est comparée par **référence** : `notes.get({ nom: "Ayoub" })` ne retrouve pas l'objet stocké avec `notes.set(ayoub, 16)`. Il faut garder l'objet dans une variable.
- Une `WeakMap` n'accepte que des **objets** comme clés (sinon `TypeError`) et ne les retient pas : quand plus rien ne référence l'objet, la paire disparaît avec lui. Elle n'a que `set`, `get`, `has` et `delete` (ni `size`, ni parcours, ni JSON). Elle sert à associer des données à un objet (élément du DOM, utilisateur, cache) sans provoquer de fuite de mémoire.
- Choisir : valeurs uniques seules → `Set` ; dictionnaire simple à clés texte ou JSON → objet ; clés de types variés, ordre, `size`, ajouts et suppressions fréquents → `Map` ; données liées à un objet sans fuite mémoire → `WeakMap`.

### Résumé partie 3, chapitre 3 : les itérations

- Rappel des boucles : `for` (nombre de tours connu), `while` (tant qu'une condition est vraie), `do...while` (au moins **un** tour, même si la condition est fausse dès le départ), `for...in` (les **clés** d'un objet), `for...of` (les **valeurs** d'un itérable), `forEach` (méthode d'un tableau, d'un `Set`, d'une `Map`, d'une `NodeList`). Moyen mnémotechnique : `in` = indices ou clés, `of` = valeurs.
- `for...in` sur un tableau donne les indices sous forme de **chaînes** (`"0"`, `"1"`) : pour un tableau, préférer `for...of`. `break` et `continue` fonctionnent dans `for`, `while` et `for...of`, mais **pas dans `forEach`** (c'est une fonction : `SyntaxError`).
- Un **itérable** se parcourt avec `for...of`, se déploie avec `...` et se décompose avec `[a, b]`. Sont itérables : chaînes, tableaux, `Set`, `Map`, `arguments`, `NodeList`. Un objet ordinaire `{}` **ne l'est pas** (`TypeError: obj is not iterable`) : passer par `Object.keys`, `Object.values` ou `Object.entries(obj)`, qui renvoient des tableaux.
- Techniquement, un itérable est un objet qui possède une méthode `[Symbol.iterator]`. On le teste avec `typeof x[Symbol.iterator] === "function"`, en vérifiant d'abord `x != null` (lire une propriété de `null` lève une erreur).
- Un **itérateur** est un objet avec une méthode `next()` qui renvoie `{ value, done }` ; `done: true` signifie qu'il n'y a plus rien. Un itérable est un objet dont `[Symbol.iterator]()` **renvoie un itérateur**. `for...of` et `...` font en coulisses : demander l'itérateur, appeler `next()` tant que `done` vaut `false`.
- Un itérateur est **à usage unique** (`[...it]` une deuxième fois donne `[]`), alors qu'un itérable se reparcourt, car chaque parcours obtient un nouvel itérateur. Pour rendre un objet itérable, on définit `[Symbol.iterator]()` : l'état (le compteur `actuel`) doit être déclaré **dans** cette méthode, sinon tous les parcours partagent le même compteur et le deuxième est vide.
- Un **générateur** (`function*` avec `yield`) est le moyen le plus simple de créer un itérateur. L'appeler n'exécute rien : cela renvoie un générateur, et chaque `next()` exécute le code jusqu'au `yield` suivant. `yield x` met en pause et donne `x` (`done: false`) ; `return x` termine (`done: true`). La valeur du `return` n'apparaît **pas** dans `for...of` ni dans `...` : `[...compter()]` donne `[1, 2]`.
- Un générateur est à la fois itérateur et itérable, à usage unique. Il produit ses valeurs **à la demande** (évaluation paresseuse), donc il peut être **infini** (`while (true) yield id++`) sans bloquer le programme. On en prend N avec `for...of` et `break`, mais jamais `[...infini]` ni `Array.from(infini)`, qui ne se terminent pas.
- Un générateur simplifie les objets itérables : `*[Symbol.iterator]() { for (let i = this.debut; i <= this.fin; i++) yield i; }` remplace le `next()` avec closure et `done`, et reste réutilisable (nouveau générateur à chaque parcours). Exemple : `function* plage(a, b) { for (let i = a; i <= b; i++) yield i; }` puis `[...plage(1, 5)]`.

### Résumé partie 3, chapitre 4 : l'objet Math

- `Math` est un objet intégré, **pas un constructeur** : on écrit `Math.round(x)`, jamais `new Math()` (`TypeError`). Constantes : `Math.PI`, `Math.E`, `Math.SQRT2` (sans parenthèses).
- Arrondis : `round` (entier le plus proche, le `.5` va **vers le haut** : `round(4.5) = 5` mais `round(-4.5) = -4`), `ceil` (vers le haut), `floor` (vers le bas), `trunc` (supprime la partie décimale). `floor` et `trunc` ne diffèrent que pour les **négatifs** : `floor(-4.2) = -5`, `trunc(-4.2) = -4`. `sign` renvoie `-1`, `0` ou `1`, et `abs` la valeur absolue (utile pour un écart : `Math.abs(a - b)`).
- Arrondir à 2 décimales : `Math.round(x * 100) / 100` donne un **nombre**, `x.toFixed(2)` donne une **chaîne** (`"14.50"`, et `"12.35" + 1` vaut `"12.351"`). Pour retrouver un nombre : `Number(x.toFixed(2))` (Ex37). Les flottants peuvent surprendre : `Math.round(1.005 * 100) / 100` donne `1`.
- `Math.pow(x, y)` équivaut à `x ** y`. `sqrt` est la racine carrée (`NaN` pour un négatif), `cbrt` la racine cubique (négatifs permis). `hypot(a, b)` vaut `√(a² + b²)` et accepte plus de deux valeurs : la distance entre deux points est `Math.hypot(dx, dy)`.
- `Math.max(...)` et `Math.min(...)` attendent des valeurs séparées : `Math.max(tableau)` renvoie `NaN`, il faut le spread `Math.max(...tableau)`. Sans aucune valeur, `Math.max()` vaut `-Infinity` et `Math.min()` vaut `Infinity` (attention à un tableau vide). Un `NaN` dans la liste contamine le résultat. Pour borner une valeur : `Math.min(max, Math.max(min, n))`.
- `Math.log` est le logarithme **népérien** (base e), pas la base 10 : voir `log2` et `log10`. `Math.exp(x)` vaut e^x. Les fonctions `sin`, `cos`, `tan` attendent des **radians** : `degrés * Math.PI / 180`. Leurs résultats sont approchés (`Math.sin(Math.PI)` vaut environ `1.2e-16`, pas `0`) : ne pas les comparer avec `===`.
- `Math.random()` renvoie un décimal dans **[0, 1[** (0 possible, 1 jamais). `Math.floor(Math.random() * n)` donne un entier de 0 à n-1, et `+ 1` de 1 à n (lancer de dé : `* 6 + 1`). Toujours `floor`, jamais `round` : avec `round`, les valeurs extrêmes sortent deux fois moins souvent.
- Formule à connaître (min **et** max inclus) : `Math.floor(Math.random() * (max - min + 1)) + min`. `max - min + 1` est le nombre de valeurs possibles et `+ min` décale l'intervalle. Sans le `+ 1`, `max` n'est **jamais** tiré.
- Un élément au hasard : `tableau[Math.floor(Math.random() * tableau.length)]` (toujours `length` ; sur un tableau vide on obtient `undefined`).
- Mélanger un tableau (Fisher-Yates) : copier avec `[...tableau]`, puis pour `i` de `length - 1` à `1`, tirer `j` entre 0 et `i` (inclus) et échanger `[copie[i], copie[j]] = [copie[j], copie[i]]`. L'original n'est pas modifié et tous les ordres sont équiprobables, ce qui n'est **pas** le cas de `sort(() => Math.random() - 0.5)`.
- `Math.random()` n'est pas sûr pour la sécurité (mots de passe, jetons) : utiliser `crypto.getRandomValues(new Uint8Array(n))`, qui remplit le tableau typé de valeurs imprévisibles.

## Lancer un exercice

Ouvrir le fichier `index.html` du dossier de l'exercice dans le navigateur
(ou avec l'extension Live Server de VS Code).
