const dateEl = document.getElementById("date");
const nombreEl = document.getElementById("nombre");
const uniteEl = document.getElementById("unite");
const erreurEl = document.getElementById("erreur");
const originalEl = document.getElementById("original");
const resultatEl = document.getElementById("resultat");

function ajouter(date, n, unite) {
  const resultat = new Date(date);

  if (unite === "jours") {
    resultat.setUTCDate(resultat.getUTCDate() + n);
    return resultat;
  }

  const nbMois = unite === "ans" ? n * 12 : n;
  const jour = date.getUTCDate();

  resultat.setUTCDate(1);
  resultat.setUTCMonth(resultat.getUTCMonth() + nbMois);

  const dernierJour = new Date(
    Date.UTC(resultat.getUTCFullYear(), resultat.getUTCMonth() + 1, 0),
  ).getUTCDate();

  resultat.setUTCDate(Math.min(jour, dernierJour));
  return resultat;
}

function formater(date) {
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function calculer() {
  const valeurDate = dateEl.value;
  const valeurNombre = nombreEl.value.trim();
  const n = Number(valeurNombre);

  if (valeurDate === "") {
    erreurEl.textContent = "Choisis une date";
    return;
  }

  if (valeurNombre === "" || !Number.isInteger(n) || n < -1000 || n > 1000) {
    erreurEl.textContent = "Nombre invalide (entier entre -1000 et 1000)";
    return;
  }

  erreurEl.textContent = "";

  const depart = new Date(valeurDate);
  const arrivee = ajouter(depart, n, uniteEl.value);

  originalEl.textContent = `Départ : ${formater(depart)}`;
  resultatEl.textContent = `Résultat : ${formater(arrivee)}`;
}

document.getElementById("btn-ajouter").addEventListener("click", calculer);
