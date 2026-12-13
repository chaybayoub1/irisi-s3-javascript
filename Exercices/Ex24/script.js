const prenomEl = document.getElementById("prenom");
const nomEl = document.getElementById("nom");
const noteEl = document.getElementById("note");
const erreurEl = document.getElementById("erreur");
const listeEl = document.getElementById("liste");
const statsEl = document.getElementById("stats");

function Etudiant(prenom, nom, note) {
  this.prenom = prenom;
  this.nom = nom;
  this.note = note;
}

Etudiant.prototype.estAdmis = function () {
  return this.note >= 10;
};

Etudiant.prototype.nomComplet = function () {
  return `${this.prenom} ${this.nom.toUpperCase()}`;
};

let etudiants = [];

function afficher() {
  let html = "";
  for (let i = 0; i < etudiants.length; i++) {
    const e = etudiants[i];
    const statut = e.estAdmis() ? "admis" : "ajourné";
    html += `<li>${e.nomComplet()} : ${e.note}/20 (${statut})</li>`;
  }
  listeEl.innerHTML = html;

  if (etudiants.length === 0) {
    statsEl.textContent = "Aucun étudiant";
    return;
  }

  let admis = 0;
  let somme = 0;
  for (let i = 0; i < etudiants.length; i++) {
    if (etudiants[i].estAdmis()) {
      admis++;
    }
    somme += etudiants[i].note;
  }
  const moyenne = somme / etudiants.length;

  statsEl.textContent = `Étudiants : ${etudiants.length} | Admis : ${admis} | Moyenne : ${moyenne.toFixed(2)}`;
}

function ajouter() {
  const prenom = prenomEl.value.trim();
  const nom = nomEl.value.trim();
  const noteBrute = noteEl.value.trim();
  const note = Number(noteBrute);

  if (
    prenom === "" ||
    nom === "" ||
    noteBrute === "" ||
    !Number.isFinite(note) ||
    note < 0 ||
    note > 20
  ) {
    erreurEl.textContent = "Prénom, nom et note (0 à 20) sont obligatoires";
    return;
  }

  erreurEl.textContent = "";

  etudiants.push(new Etudiant(prenom, nom, note));
  afficher();
}

function vider() {
  etudiants = [];
  listeEl.innerHTML = "";
  statsEl.textContent = "";
}

document.getElementById("btn-ajouter").addEventListener("click", ajouter);
document.getElementById("btn-vider").addEventListener("click", vider);

afficher();
