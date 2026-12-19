const nomEl = document.getElementById("nom");
const filiereEl = document.getElementById("filiere");
const noteEl = document.getElementById("note");
const btnAjouterEl = document.getElementById("btn-ajouter");
const btnResetEl = document.getElementById("btn-reset");
const erreurEl = document.getElementById("erreur");
const infoEl = document.getElementById("info");
const groupesEl = document.getElementById("groupes");
const nbFilieresEl = document.getElementById("nb-filieres");
const nbEtudiantsEl = document.getElementById("nb-etudiants");
const jsonEl = document.getElementById("json");

const etudiants = [];

function pluriel(n) {
  return n > 1 ? "s" : "";
}

function moyenne(liste) {
  return liste.reduce((somme, e) => somme + e.note, 0) / liste.length;
}

function meilleur(liste) {
  return liste.reduce((best, e) => (e.note > best.note ? e : best));
}

function afficher() {
  const groupes = Map.groupBy(etudiants, e => e.filiere);
  const moyennes = new Map();
  const lignes = [];

  for (const [filiere, liste] of groupes) {
    const moy = moyenne(liste);
    const best = meilleur(liste);
    moyennes.set(filiere, Number(moy.toFixed(2)));

    const li = document.createElement("li");
    li.textContent =
      `${filiere} : ${liste.length} étudiant${pluriel(liste.length)}, ` +
      `moyenne ${moy.toFixed(2)}, meilleur : ${best.nom} (${best.note})`;
    lignes.push(li);
  }

  groupesEl.replaceChildren(...lignes);
  nbFilieresEl.textContent = `Filières : ${groupes.size}`;
  nbEtudiantsEl.textContent = `Étudiants : ${etudiants.length}`;
  jsonEl.textContent = JSON.stringify(Object.fromEntries(moyennes));
}

function ajouter() {
  erreurEl.textContent = "";
  infoEl.textContent = "";

  const nom = nomEl.value.trim();
  const filiere = filiereEl.value.trim().toUpperCase();
  const texteNote = noteEl.value.trim();
  const note = Number(texteNote);

  if (nom === "") {
    erreurEl.textContent = "Saisis un nom";
    return;
  }
  if (filiere === "") {
    erreurEl.textContent = "Saisis une filière";
    return;
  }
  if (texteNote === "" || Number.isNaN(note) || note < 0 || note > 20) {
    erreurEl.textContent = "Note invalide (0 à 20)";
    return;
  }
  if (etudiants.some(e => e.nom.toLowerCase() === nom.toLowerCase())) {
    erreurEl.textContent = `« ${nom} » existe déjà`;
    return;
  }

  etudiants.push({ nom, filiere, note });
  nomEl.value = "";
  noteEl.value = "";
  infoEl.textContent = `${nom} ajouté en ${filiere}`;
  afficher();
}

function reinitialiser() {
  etudiants.splice(0);
  erreurEl.textContent = "";
  infoEl.textContent = "Liste réinitialisée";
  afficher();
}

btnAjouterEl.addEventListener("click", ajouter);
btnResetEl.addEventListener("click", reinitialiser);

afficher();
