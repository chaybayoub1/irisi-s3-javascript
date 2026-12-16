const noteEl = document.getElementById("note");
const erreurEl = document.getElementById("erreur");
const listeEl = document.getElementById("liste");
const nbEl = document.getElementById("nb");
const moyenneEl = document.getElementById("moyenne");
const meilleureEl = document.getElementById("meilleure");
const plusBasseEl = document.getElementById("plus-basse");
const admisEl = document.getElementById("admis");
const trieesEl = document.getElementById("triees");

const notes = [];

function lireNote() {
  const valeur = noteEl.value.trim();
  if (valeur === "") {
    return null;
  }
  const note = Number(valeur);
  if (!Number.isFinite(note) || note < 0 || note > 20) {
    return null;
  }
  return note;
}

function afficher() {
  listeEl.innerHTML = notes
    .map((note, i) => `<li>Note ${i + 1} : ${note}</li>`)
    .join("");

  nbEl.textContent = `Nombre de notes : ${notes.length}`;

  if (notes.length === 0) {
    moyenneEl.textContent = "Moyenne : -";
    meilleureEl.textContent = "Meilleure note : -";
    plusBasseEl.textContent = "Plus basse note : -";
    admisEl.textContent = "Admis : 0 sur 0";
    trieesEl.textContent = "Notes triées : -";
    return;
  }

  const somme = notes.reduce((total, note) => total + note, 0);
  const nbAdmis = notes.filter((note) => note >= 10).length;
  const triees = notes.toSorted((a, b) => a - b);

  moyenneEl.textContent = `Moyenne : ${(somme / notes.length).toFixed(2)}`;
  meilleureEl.textContent = `Meilleure note : ${Math.max(...notes)}`;
  plusBasseEl.textContent = `Plus basse note : ${Math.min(...notes)}`;
  admisEl.textContent = `Admis : ${nbAdmis} sur ${notes.length}`;
  trieesEl.textContent = `Notes triées : ${triees.join(", ")}`;
}

function ajouter() {
  const note = lireNote();

  if (note === null) {
    erreurEl.textContent = "Note invalide (entre 0 et 20)";
    return;
  }

  erreurEl.textContent = "";
  notes.push(note);
  noteEl.value = "";
  noteEl.focus();
  afficher();
}

function retirer() {
  notes.pop();
  afficher();
}

function vider() {
  notes.length = 0;
  afficher();
}

document.getElementById("btn-ajouter").addEventListener("click", ajouter);
document.getElementById("btn-retirer").addEventListener("click", retirer);
document.getElementById("btn-vider").addEventListener("click", vider);

afficher();
