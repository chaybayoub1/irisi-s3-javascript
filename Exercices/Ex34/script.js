const motEl = document.getElementById("mot");
const vracEl = document.getElementById("vrac");

const btnAjouterEl = document.getElementById("btn-ajouter");
const btnRetirerEl = document.getElementById("btn-retirer");
const btnViderEl = document.getElementById("btn-vider");
const btnImporterEl = document.getElementById("btn-importer");

const erreurEl = document.getElementById("erreur");
const infoEl = document.getElementById("info");
const nbEl = document.getElementById("nb");
const listeEl = document.getElementById("liste");
const alphaEl = document.getElementById("alpha");

const tags = new Set();

function normaliser(texte) {
  return texte.trim().toLowerCase();
}

function effacerMessages() {
  erreurEl.textContent = "";
  infoEl.textContent = "";
}

function afficher() {
  const lignes = [...tags].map((mot) => {
    const li = document.createElement("li");
    li.textContent = mot;
    return li;
  });
  listeEl.replaceChildren(...lignes);

  nbEl.textContent = `Nombre de mots-clés : ${tags.size}`;

  const alphabetique = [...tags].sort((a, b) => a.localeCompare(b, "fr"));
  alphaEl.textContent = `Ordre alphabétique : ${alphabetique.length > 0 ? alphabetique.join(", ") : "-"}`;
}

function ajouter() {
  effacerMessages();
  const mot = normaliser(motEl.value);

  if (mot === "") {
    erreurEl.textContent = "Saisis un mot-clé";
    return;
  }

  if (tags.has(mot)) {
    erreurEl.textContent = `« ${mot} » existe déjà`;
    return;
  }

  tags.add(mot);
  motEl.value = "";
  afficher();
}

function retirer() {
  effacerMessages();
  const mot = normaliser(motEl.value);

  if (mot === "") {
    erreurEl.textContent = "Saisis un mot-clé";
    return;
  }

  if (!tags.delete(mot)) {
    erreurEl.textContent = `« ${mot} » est introuvable`;
    return;
  }

  motEl.value = "";
  afficher();
}

function vider() {
  effacerMessages();
  tags.clear();
  afficher();
}

function pluriel(n) {
  return n > 1 ? "s" : "";
}

function importer() {
  effacerMessages();
  const mots = vracEl.value
    .split(",")
    .map(normaliser)
    .filter((mot) => mot !== "");

  if (mots.length === 0) {
    erreurEl.textContent = "Rien à importer";
    return;
  }

  const tailleAvant = tags.size;
  mots.forEach((mot) => tags.add(mot));
  const ajoutes = tags.size - tailleAvant;
  const doublons = mots.length - ajoutes;

  vracEl.value = "";
  infoEl.textContent =
    `${ajoutes} ajouté${pluriel(ajoutes)}, ` +
    `${doublons} doublon${pluriel(doublons)} ignoré${pluriel(doublons)}`;
  afficher();
}

btnAjouterEl.addEventListener("click", ajouter);
btnRetirerEl.addEventListener("click", retirer);
btnViderEl.addEventListener("click", vider);
btnImporterEl.addEventListener("click", importer);

afficher();
