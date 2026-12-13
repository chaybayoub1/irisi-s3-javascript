const nombreEl = document.getElementById("nombre");
const erreurEl = document.getElementById("erreur");
const resultatLetEl = document.getElementById("resultat-let");
const resultatVarEl = document.getElementById("resultat-var");

let timers = [];

function reinitialiser() {
  resultatLetEl.textContent = "let :";
  resultatVarEl.textContent = "var :";
}

function ajouterValeur(element, valeur) {
  if (element.textContent.endsWith(":")) {
    element.textContent += ` ${valeur}`;
  } else {
    element.textContent += `, ${valeur}`;
  }
}

function lancer() {
  const valeur = nombreEl.value.trim();
  const n = Number(valeur);

  if (valeur === "" || !Number.isInteger(n) || n < 1 || n > 10) {
    erreurEl.textContent = "Nombre invalide (entier entre 1 et 10)";
    return;
  }

  erreurEl.textContent = "";

  for (const id of timers) {
    clearTimeout(id);
  }
  timers = [];
  reinitialiser();

  for (let i = 1; i <= n; i++) {
    const id = setTimeout(() => {
      ajouterValeur(resultatLetEl, i);
    }, i * 300);
    timers.push(id);
  }

  for (var j = 1; j <= n; j++) {
    const id = setTimeout(() => {
      ajouterValeur(resultatVarEl, j);
    }, j * 300);
    timers.push(id);
  }
}

document.getElementById("btn-lancer").addEventListener("click", lancer);

reinitialiser();
