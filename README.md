# JavaScript : apprendre en pratiquant

Exercices du module **Développement Web Front End**.
Méthode : théorie d'abord, puis exercices (HTML/CSS fournis, JavaScript écrit à la main), puis correction.

## Structure

```
.
└── Exercices/
    └── Ex1/ ... Ex10/    index.html + style.css + script.js
```

## Exercices

| Exercice | Sujet                       | Notions                                                                                  |
| -------- | --------------------------- | ---------------------------------------------------------------------------------------- |
| Ex1      | Modifier une page           | `getElementById`, `innerHTML`, `style`, `display`                                        |
| Ex2      | Test JS Output              | `innerHTML` vs `innerText`, `console.log`, `alert`, `document.write`                     |
| Ex3      | Carte produit               | syntaxe, `const` / `let`, calcul d'un total, erreur de réaffectation                     |
| Ex4      | Comparateur de notes        | opérateurs arithmétiques et de comparaison, ternaire                                     |
| Ex5      | Fiche étudiant              | `??`, `\|\|`, `?.` (valeurs par défaut, objet sans adresse)                              |
| Ex6      | Mention de l'étudiant       | `if / else if / else`, ternaire, validation d'une saisie (champ vide, note hors limites) |
| Ex7      | Horaires de la bibliothèque | `switch` (cases groupés), `&&` / `\|\|`, validation de l'heure                           |
| Ex8      | Table de multiplication     | boucle `for`, construction de HTML avec des template strings, accumulateur               |
| Ex9      | Analyse de notes            | `for...of`, `continue`, `break`, `typeof`, `0` est une note valide                       |
| Ex10     | Doubler un capital          | boucle `while`, valider avant de boucler (éviter la boucle infinie), ternaire            |

## Points clés retenus

- Toujours comparer avec `===` et `!==`.
- Une valeur lue dans un formulaire est une **chaîne** : la convertir avec `Number()` avant de calculer.
- `0` est une valeur valide : utiliser `??` plutôt que `||` pour une valeur par défaut.
- Valider la saisie **avant** de calculer, et sortir tôt avec `return`.
- Attention aux limites : `<` ou `<=`, et le cas de l'égalité.
- Dans un `while`, la variable de la condition doit évoluer, sinon la boucle est infinie.

## Lancer un exercice

Ouvrir le fichier `index.html` du dossier de l'exercice dans le navigateur
(ou avec l'extension Live Server de VS Code).
