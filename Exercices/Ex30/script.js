const anneeEl = document.getElementById("annee");
const moisEl = document.getElementById("mois");
const erreurEl = document.getElementById("erreur");
const titreEl = document.getElementById("titre");
const nbJoursEl = document.getElementById("nb-jours");
const bissextileEl = document.getElementById("bissextile");
const premierJourEl = document.getElementById("premier-jour");
const weekendsEl = document.getElementById("weekends");
const listeEl = document.getElementById("liste");

const jours = [
  "dimanche",
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
];

const mois = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

function nombreDeJours(annee, m) {
  return new Date(Date.UTC(annee, m, 0)).getUTCDate();
}

function estBissextile(annee) {
  return nombreDeJours(annee, 2) === 29;
}

function afficher() {
  const valeurAnnee = anneeEl.value.trim();
  const annee = Number(valeurAnnee);
  const m = Number(moisEl.value);

  if (
    valeurAnnee === "" ||
    !Number.isInteger(annee) ||
    annee < 1900 ||
    annee > 2100
  ) {
    erreurEl.textContent = "Année invalide (entre 1900 et 2100)";
    return;
  }

  erreurEl.textContent = "";

  const nbJours = nombreDeJours(annee, m);
  const premierJour = new Date(Date.UTC(annee, m - 1, 1)).getUTCDay();

  let nbSamedis = 0;
  let nbDimanches = 0;
  let html = "";

  for (let jour = 1; jour <= nbJours; jour++) {
    const numeroJour = new Date(Date.UTC(annee, m - 1, jour)).getUTCDay();
    const estWeekend = numeroJour === 6 || numeroJour === 0;

    if (numeroJour === 6) nbSamedis++;
    if (numeroJour === 0) nbDimanches++;

    html += estWeekend
      ? `<li class="weekend">${jours[numeroJour]} ${jour}</li>`
      : `<li>${jours[numeroJour]} ${jour}</li>`;
  }

  titreEl.textContent = `${mois[m - 1]} ${annee}`;
  nbJoursEl.textContent = `${nbJours} jours`;
  bissextileEl.textContent = `Année bissextile : ${estBissextile(annee) ? "oui" : "non"}`;
  premierJourEl.textContent = `Premier jour : ${jours[premierJour]}`;
  weekendsEl.textContent = `${nbSamedis} samedis et ${nbDimanches} dimanches`;
  listeEl.innerHTML = html;
}

document.getElementById("btn-afficher").addEventListener("click", afficher);
