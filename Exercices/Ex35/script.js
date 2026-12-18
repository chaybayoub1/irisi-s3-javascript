const listeAEl = document.getElementById("liste-a");
const listeBEl = document.getElementById("liste-b");
const btnComparerEl = document.getElementById("btn-comparer");

const erreurEl = document.getElementById("erreur");
const nbAEl = document.getElementById("nb-a");
const nbBEl = document.getElementById("nb-b");
const unionEl = document.getElementById("union");
const interEl = document.getElementById("inter");
const diffABEl = document.getElementById("diff-ab");
const diffBAEl = document.getElementById("diff-ba");
const symEl = document.getElementById("sym");
const relationEl = document.getElementById("relation");

function normaliser(texte) {
  return texte.trim().toLowerCase();
}

function lireGroupe(texte) {
  const elements = texte
    .split(",")
    .map(normaliser)
    .filter((element) => element !== "");
  return new Set(elements);
}

function formater(ensemble) {
  if (ensemble.size === 0) {
    return "-";
  }
  return [...ensemble].sort((a, b) => a.localeCompare(b, "fr")).join(", ");
}

function pluriel(n) {
  return n > 1 ? "s" : "";
}

function decrireRelation(A, B) {
  if (A.isSubsetOf(B) && B.isSubsetOf(A)) {
    return "A et B sont identiques";
  }
  if (A.isSubsetOf(B)) {
    return "A est inclus dans B";
  }
  if (B.isSubsetOf(A)) {
    return "B est inclus dans A";
  }
  if (A.isDisjointFrom(B)) {
    return "A et B n'ont aucun élément commun";
  }
  return "A et B se chevauchent";
}

function comparer() {
  const A = lireGroupe(listeAEl.value);
  const B = lireGroupe(listeBEl.value);

  if (A.size === 0 && B.size === 0) {
    erreurEl.textContent = "Saisis au moins un élément";
    return;
  }

  erreurEl.textContent = "";

  nbAEl.textContent = `Groupe A : ${A.size} élément${pluriel(A.size)}`;
  nbBEl.textContent = `Groupe B : ${B.size} élément${pluriel(B.size)}`;
  unionEl.textContent = `Union : ${formater(A.union(B))}`;
  interEl.textContent = `Intersection : ${formater(A.intersection(B))}`;
  diffABEl.textContent = `A sans B : ${formater(A.difference(B))}`;
  diffBAEl.textContent = `B sans A : ${formater(B.difference(A))}`;
  symEl.textContent = `Différence symétrique : ${formater(A.symmetricDifference(B))}`;
  relationEl.textContent = decrireRelation(A, B);
}

btnComparerEl.addEventListener("click", comparer);
