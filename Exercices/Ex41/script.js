const nomsEl = document.getElementById("noms");
const btnGagnantEl = document.getElementById("btn-gagnant");
const btnMelangerEl = document.getElementById("btn-melanger");
const minEl = document.getElementById("min");
const maxEl = document.getElementById("max");
const btnNumeroEl = document.getElementById("btn-numero");
const erreurEl = document.getElementById("erreur");
const gagnantEl = document.getElementById("gagnant");
const ordreEl = document.getElementById("ordre");
const numeroEl = document.getElementById("numero");

function entierAleatoire(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function lireNoms() {
  return nomsEl.value
    .split(",")
    .map(nom => nom.trim())
    .filter(nom => nom !== "");
}

function lireEntier(texte) {
  const t = texte.trim();
  if (t === "") return null;               
  const n = Number(t);
  return Number.isInteger(n) ? n : null;
}

function tirerGagnant() {
  erreurEl.textContent = "";

  const noms = lireNoms();
  if (noms.length === 0) {
    erreurEl.textContent = "Saisis au moins un nom";
    return;
  }

  const index = Math.floor(Math.random() * noms.length);   
  gagnantEl.textContent = `Gagnant : ${noms[index]}`;
}

function melangerListe() {
  erreurEl.textContent = "";

  const noms = lireNoms();
  if (noms.length === 0) {
    erreurEl.textContent = "Saisis au moins un nom";
    return;
  }

  const lignes = melanger(noms).map(nom => {
    const li = document.createElement("li");
    li.textContent = nom;
    return li;
  });
  ordreEl.replaceChildren(...lignes);
}

function tirerNumero() {
  erreurEl.textContent = "";

  const min = lireEntier(minEl.value);
  const max = lireEntier(maxEl.value);
  if (min === null || max === null || min > max) {
    erreurEl.textContent = "Intervalle invalide (entiers, min ≤ max)";
    return;                               
  }

  numeroEl.textContent = `Numéro : ${entierAleatoire(min, max)}`;
}

btnGagnantEl.addEventListener("click", tirerGagnant);
btnMelangerEl.addEventListener("click", melangerListe);
btnNumeroEl.addEventListener("click", tirerNumero);

gagnantEl.textContent = "Gagnant : -";
numeroEl.textContent = "Numéro : -";
ordreEl.replaceChildren();
