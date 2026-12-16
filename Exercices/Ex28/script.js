const dateDebutEl = document.getElementById("date-debut");
const dateFinEl = document.getElementById("date-fin");
const erreurEl = document.getElementById("erreur");
const ecartEl = document.getElementById("ecart");
const sensEl = document.getElementById("sens");
const detailDebutEl = document.getElementById("detail-debut");
const detailFinEl = document.getElementById("detail-fin");

const MS_PAR_JOUR = 24 * 60 * 60 * 1000;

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

function formater(date) {
  return `${jours[date.getUTCDay()]} ${date.getUTCDate()} ${mois[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

function calculer() {
  const valeurDebut = dateDebutEl.value;
  const valeurFin = dateFinEl.value;

  if (valeurDebut === "" || valeurFin === "") {
    erreurEl.textContent = "Choisis les deux dates";
    return;
  }

  erreurEl.textContent = "";

  const debut = new Date(valeurDebut);
  const fin = new Date(valeurFin);

  const difference = Math.round((fin - debut) / MS_PAR_JOUR);
  const n = Math.abs(difference);

  ecartEl.textContent = `${n} jour${n > 1 ? "s" : ""}`;

  if (difference > 0) {
    sensEl.textContent = "La fin est après le début";
  } else if (difference < 0) {
    sensEl.textContent = "La fin est avant le début";
  } else {
    sensEl.textContent = "Les deux dates sont identiques";
  }

  detailDebutEl.textContent = `Début : ${formater(debut)}`;
  detailFinEl.textContent = `Fin : ${formater(fin)}`;
}

document.getElementById("btn-calculer").addEventListener("click", calculer);
