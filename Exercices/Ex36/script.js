const produitEl = document.getElementById("produit");
const qteEl = document.getElementById("qte");
const btnAjouterEl = document.getElementById("btn-ajouter");
const btnRetirerEl = document.getElementById("btn-retirer");
const btnSupprimerEl = document.getElementById("btn-supprimer");
const btnViderEl = document.getElementById("btn-vider");
const erreurEl = document.getElementById("erreur");
const infoEl = document.getElementById("info");
const listeEl = document.getElementById("liste");
const nbRefsEl = document.getElementById("nb-refs");
const totalEl = document.getElementById("total");
const topEl = document.getElementById("top");
const jsonEl = document.getElementById("json");

const stock = new Map();

function normaliser(texte) {
  return texte.trim().toLowerCase();
}

function effacerMessages() {
  erreurEl.textContent = "";
  infoEl.textContent = "";
}

function viderChamps() {
  produitEl.value = "";
  qteEl.value = "";
}

function afficher() {
  const lignes = [];
  let total = 0;
  let topProduit = "";
  let topQte = 0;

  for (const [produit, qte] of stock) {
    const li = document.createElement("li");
    li.textContent = `${produit} : ${qte}`;
    lignes.push(li);

    total += qte;
    if (qte > topQte) {          
      topProduit = produit;
    }
  }

  listeEl.replaceChildren(...lignes);
  nbRefsEl.textContent = `Références : ${stock.size}`;
  totalEl.textContent = `Articles en stock : ${total}`;
  topEl.textContent = stock.size === 0
    ? "Plus gros stock : -"
    : `Plus gros stock : ${topProduit} (${topQte})`;
  jsonEl.textContent = JSON.stringify(Object.fromEntries(stock));
}

function lireSaisie(avecQte) {
  const produit = normaliser(produitEl.value);
  if (produit === "") {
    erreurEl.textContent = "Saisis un produit";
    return null;
  }

  let qte = 0;
  if (avecQte) {
    qte = Number(qteEl.value);
    if (!Number.isInteger(qte) || qte < 1) {
      erreurEl.textContent = "Quantité invalide (entier ≥ 1)";
      return null;
    }
  }

  return { produit, qte };
}

function ajouter() {
  effacerMessages();
  const saisie = lireSaisie(true);
  if (saisie === null) return;
  const { produit, qte } = saisie;

  if (stock.has(produit)) {
    const ancienne = stock.get(produit);
    stock.set(produit, ancienne + qte);
    infoEl.textContent = `« ${produit} » : ${ancienne} → ${ancienne + qte}`;
  } else {
    stock.set(produit, qte);
    infoEl.textContent = `« ${produit} » ajouté : ${qte}`;
  }

  viderChamps();
  afficher();
}

function retirer() {
  effacerMessages();
  const saisie = lireSaisie(true);
  if (saisie === null) return;
  const { produit, qte } = saisie;

  if (!stock.has(produit)) {
    erreurEl.textContent = `« ${produit} » est introuvable`;
    return;
  }

  const disponible = stock.get(produit);
  if (qte > disponible) {
    erreurEl.textContent = `Stock insuffisant pour « ${produit} » (${disponible} disponible)`;
    return;
  }

  if (qte === disponible) {
    stock.delete(produit);
    infoEl.textContent = `« ${produit} » épuisé, retiré du stock`;
  } else {
    stock.set(produit, disponible - qte);
    infoEl.textContent = `« ${produit} » : ${disponible} → ${disponible - qte}`;
  }

  viderChamps();
  afficher();
}

function supprimer() {
  effacerMessages();
  const saisie = lireSaisie(false);
  if (saisie === null) return;
  const { produit } = saisie;

  if (!stock.delete(produit)) {
    erreurEl.textContent = `« ${produit} » est introuvable`;
    return;
  }

  infoEl.textContent = `« ${produit} » supprimé`;
  viderChamps();
  afficher();
}

function vider() {
  effacerMessages();
  stock.clear();
  infoEl.textContent = "Stock vidé.";
  afficher();
}

btnAjouterEl.addEventListener("click", ajouter);
btnRetirerEl.addEventListener("click", retirer);
btnSupprimerEl.addEventListener("click", supprimer);
btnViderEl.addEventListener("click", vider);

afficher();
