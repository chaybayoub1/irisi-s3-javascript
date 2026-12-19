const notesEl = document.getElementById("notes");
const btnCalculerEl = document.getElementById("btn-calculer");
const erreurEl = document.getElementById("erreur");
const nbEl = document.getElementById("nb");
const minEl = document.getElementById("min");
const maxEl = document.getElementById("max");
const etenduEl = document.getElementById("etendue");
const moyenneEl = document.getElementById("moyenne");
const ecartEl = document.getElementById("ecart");
const procheEl = document.getElementById("proche");
const bilanEl = document.getElementById("bilan");

function arrondir(x) {
  return Math.round(x * 100) / 100;
}

function estNoteValide(n) {
  return !Number.isNaN(n) && n >= 0 && n <= 20;
}

function afficherVide() {
  nbEl.textContent = "Notes : 0";
  minEl.textContent = "Minimum : -";
  maxEl.textContent = "Maximum : -";
  etenduEl.textContent = "Étendue : -";
  moyenneEl.textContent = "Moyenne : -";
  ecartEl.textContent = "Écart-type : -";
  procheEl.textContent = "Plus proche de la moyenne : -";
  bilanEl.textContent = "Au-dessus : 0, en dessous : 0, égales : 0";
}

function calculer() {
  erreurEl.textContent = "";

  const textes = notesEl.value
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t !== "");

  const invalide = textes.find((t) => !estNoteValide(Number(t)));
  if (invalide !== undefined) {
    erreurEl.textContent = `« ${invalide} » n'est pas une note valide (0 à 20)`;
    return;
  }

  if (textes.length === 0) {
    erreurEl.textContent = "Saisis au moins une note";
    return;
  }

  const notes = textes.map(Number);
  const min = Math.min(...notes);
  const max = Math.max(...notes);

  const moyenne = notes.reduce((somme, n) => somme + n, 0) / notes.length;
  const variance =
    notes.reduce((somme, n) => somme + (n - moyenne) ** 2, 0) / notes.length;
  const ecartType = Math.sqrt(variance);

  const proche = notes.reduce((meilleure, n) =>
    Math.abs(n - moyenne) < Math.abs(meilleure - moyenne) ? n : meilleure,
  );

  const au_dessus = notes.filter((n) => Math.sign(n - moyenne) === 1).length;
  const en_dessous = notes.filter((n) => Math.sign(n - moyenne) === -1).length;
  const egales = notes.filter((n) => Math.sign(n - moyenne) === 0).length;

  nbEl.textContent = `Notes : ${notes.length}`;
  minEl.textContent = `Minimum : ${min}`;
  maxEl.textContent = `Maximum : ${max}`;
  etenduEl.textContent = `Étendue : ${arrondir(max - min)}`;
  moyenneEl.textContent = `Moyenne : ${arrondir(moyenne)}`;
  ecartEl.textContent = `Écart-type : ${arrondir(ecartType)}`;
  procheEl.textContent = `Plus proche de la moyenne : ${proche}`;
  bilanEl.textContent = `Au-dessus : ${au_dessus}, en dessous : ${en_dessous}, égales : ${egales}`;
}

btnCalculerEl.addEventListener("click", calculer);

afficherVide();
