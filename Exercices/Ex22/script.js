const prenomEl = document.getElementById("prenom");
const nomEl = document.getElementById("nom");
const noteEl = document.getElementById("note");
const cleEl = document.getElementById("cle");
const erreurEl = document.getElementById("erreur");
const ficheEl = document.getElementById("fiche");
const jsonEl = document.getElementById("json");

const etudiant = {};

function afficher() {
  let html = "";

  for (const propriete in etudiant) {
    html += `<li>${propriete} : ${etudiant[propriete]}</li>`;
  }

  ficheEl.innerHTML = html;

  jsonEl.textContent = JSON.stringify(etudiant);
}

function enregistrer() {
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

  etudiant.prenom = prenom;
  etudiant.nom = nom;
  etudiant.note = note;
  etudiant.admis = note >= 10;

  afficher();
}

function supprimer() {
  const cle = cleEl.value.trim();

  if (cle === "") {
    erreurEl.textContent = "Écrivez le nom d'une propriété";
    return;
  }

  if (!Object.hasOwn(etudiant, cle)) {
    erreurEl.textContent = `Propriété inexistante : ${cle}`;
    return;
  }

  erreurEl.textContent = "";

  delete etudiant[cle]; 

  afficher();
}

document
  .getElementById("btn-enregistrer")
  .addEventListener("click", enregistrer);
document.getElementById("btn-supprimer").addEventListener("click", supprimer);


afficher();
