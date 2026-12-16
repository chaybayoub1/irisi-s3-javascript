const cneEl = document.getElementById("cne");
const nomEl = document.getElementById("nom");
const noteEl = document.getElementById("note");
const cneSupprEl = document.getElementById("cne-suppr");
const erreurEl = document.getElementById("erreur");
const resumeEl = document.getElementById("resume");
const listeEl = document.getElementById("liste");

const etudiants = [];

function normaliserCne(valeur) {
  return valeur.trim().toUpperCase();
}

function afficher() {
  const lignes = etudiants.map((e) => {
    const li = document.createElement("li");
    li.textContent = `${e.cne} - ${e.nom} (${e.note}/20)`;
    return li;
  });
  listeEl.replaceChildren(...lignes);

  if (etudiants.length === 0) {
    resumeEl.textContent = "Étudiants : 0 | Moyenne : - | Admis : 0";
    return;
  }

  const somme = etudiants.reduce((total, e) => total + e.note, 0);
  const nbAdmis = etudiants.filter((e) => e.note >= 10).length;
  resumeEl.textContent =
    `Étudiants : ${etudiants.length} | ` +
    `Moyenne : ${(somme / etudiants.length).toFixed(2)} | ` +
    `Admis : ${nbAdmis}`;
}

function ajouter() {
  const cne = normaliserCne(cneEl.value);
  const nom = nomEl.value.trim();
  const valeurNote = noteEl.value.trim();

  if (cne === "" || nom === "" || valeurNote === "") {
    erreurEl.textContent = "Tous les champs sont obligatoires";
    return;
  }

  const note = Number(valeurNote);
  if (!Number.isFinite(note) || note < 0 || note > 20) {
    erreurEl.textContent = "Note invalide (entre 0 et 20)";
    return;
  }

  if (etudiants.some((e) => e.cne === cne)) {
    erreurEl.textContent = "CNE déjà utilisé";
    return;
  }

  erreurEl.textContent = "";
  etudiants.push({ cne, nom, note });
  cneEl.value = "";
  nomEl.value = "";
  noteEl.value = "";
  cneEl.focus();
  afficher();
}

function supprimer() {
  const cne = normaliserCne(cneSupprEl.value);

  if (cne === "") {
    erreurEl.textContent = "Saisis un CNE";
    return;
  }

  const index = etudiants.findIndex((e) => e.cne === cne);
  if (index === -1) {
    erreurEl.textContent = "CNE introuvable";
    return;
  }

  erreurEl.textContent = "";
  etudiants.splice(index, 1);
  cneSupprEl.value = "";
  afficher();
}

function trierParNote() {
  etudiants.sort((a, b) => b.note - a.note);
  afficher();
}

function trierParNom() {
  etudiants.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  afficher();
}

document.getElementById("btn-ajouter").addEventListener("click", ajouter);
document.getElementById("btn-supprimer").addEventListener("click", supprimer);
document.getElementById("btn-tri-note").addEventListener("click", trierParNote);
document.getElementById("btn-tri-nom").addEventListener("click", trierParNom);

afficher();
