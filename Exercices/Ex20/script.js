const erreurEl = document.getElementById("erreur");
const affichageEl = document.getElementById("affichage");
const etatEl = document.getElementById("etat");

let minuteur = null; 
let restant = 0; 

function formatter(secondes) {
  const mm = Math.floor(secondes / 60);
  const ss = secondes % 60;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

function tic() {
  restant--;
  affichageEl.textContent = formatter(restant);

  if (restant === 0) {
    clearInterval(minuteur);
    minuteur = null;
    etatEl.textContent = "Terminé !";
  }
}

function demarrer() {
  if (minuteur !== null) return;

  if (restant === 0) {
    const valeur = document.getElementById("duree").value.trim();
    const duree = Number(valeur);

    if (valeur === "" || !Number.isInteger(duree) || duree < 1 || duree > 3600) {
      erreurEl.textContent = "Durée invalide (entier entre 1 et 3600)";
      return;
    }

    restant = duree;
  }

  erreurEl.textContent = "";
  affichageEl.textContent = formatter(restant);
  etatEl.textContent = "En cours";
  minuteur = setInterval(tic, 1000);
}

function pause() {
  if (minuteur === null) return;

  clearInterval(minuteur);
  minuteur = null;
  etatEl.textContent = "En pause";
}

function reinitialiser() {
  clearInterval(minuteur);
  minuteur = null;
  restant = 0;
  affichageEl.textContent = formatter(0);
  etatEl.textContent = "Prêt";
  erreurEl.textContent = "";
}

document.getElementById("btn-demarrer").addEventListener("click", demarrer);
document.getElementById("btn-pause").addEventListener("click", pause);
document.getElementById("btn-reinitialiser").addEventListener("click", reinitialiser);
