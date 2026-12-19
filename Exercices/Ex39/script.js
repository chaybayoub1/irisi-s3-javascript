const itemsEl = document.getElementById("items");
const tailleEl = document.getElementById("taille");
const btnChargerEl = document.getElementById("btn-charger");
const btnSuivanteEl = document.getElementById("btn-suivante");
const btnToutEl = document.getElementById("btn-tout");
const erreurEl = document.getElementById("erreur");
const etatEl = document.getElementById("etat");
const pageEl = document.getElementById("page");
const toutesEl = document.getElementById("toutes");

function* decouper(tableau, taille) {
  for (let i = 0; i < tableau.length; i += taille) {
    yield tableau.slice(i, i + taille);      
  }
}

let generateur = null;
let items = [];
let taille = 0;
let nbPages = 0;
let numeroPage = 0;

function pluriel(n) {
  return n > 1 ? "s" : "";
}

function charger() {
  erreurEl.textContent = "";

  const elements = itemsEl.value
    .split(",")
    .map(e => e.trim())
    .filter(e => e !== "");

  if (elements.length === 0) {
    erreurEl.textContent = "Saisis au moins un élément";
    return;
  }

  const tailleSaisie = Number(tailleEl.value);
  if (!Number.isInteger(tailleSaisie) || tailleSaisie < 1) {
    erreurEl.textContent = "Taille invalide (entier ≥ 1)";
    return;
  }

  items = elements;
  taille = tailleSaisie;
  nbPages = Math.ceil(items.length / taille);
  numeroPage = 0;
  generateur = decouper(items, taille);

  pageEl.textContent = "Page : -";
  etatEl.textContent =
    `${items.length} élément${pluriel(items.length)}, ` +
    `${nbPages} page${pluriel(nbPages)} (taille ${taille})`;
  toutesEl.replaceChildren();
}

function pageSuivante() {
  erreurEl.textContent = "";

  if (generateur === null) {
    erreurEl.textContent = "Charge d'abord des éléments";
    return;
  }

  const suivante = generateur.next();
  if (suivante.done) {
    etatEl.textContent = "Fin : toutes les pages ont été vues";
    return;                                 
  }

  numeroPage++;
  pageEl.textContent = `Page ${numeroPage} / ${nbPages} : ${suivante.value.join(", ")}`;
}

function toutAfficher() {
  erreurEl.textContent = "";

  if (generateur === null) {
    erreurEl.textContent = "Charge d'abord des éléments";
    return;
  }

  const pages = [...decouper(items, taille)];
  const lignes = pages.map((page, indice) => {
    const li = document.createElement("li");
    li.textContent = `Page ${indice + 1} : ${page.join(", ")}`;
    return li;
  });
  toutesEl.replaceChildren(...lignes);
}

btnChargerEl.addEventListener("click", charger);
btnSuivanteEl.addEventListener("click", pageSuivante);
btnToutEl.addEventListener("click", toutAfficher);

pageEl.textContent = "Page : -";
etatEl.textContent = "Rien de chargé";
