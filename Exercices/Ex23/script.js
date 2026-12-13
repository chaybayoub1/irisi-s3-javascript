const montantEl = document.getElementById("montant");
const erreurEl = document.getElementById("erreur");
const resumeEl = document.getElementById("resume");
const historiqueEl = document.getElementById("historique");

const compte = {
  titulaire: "Ayoub",
  solde: 1000,
  historique: [],

  deposer(m) {
    this.solde += m;
    this.historique.push(`Dépôt : +${m} DH`);
    return this.solde;
  },

  retirer(m) {
    if (m > this.solde) {
      return "Solde insuffisant";
    }
    this.solde -= m;
    this.historique.push(`Retrait : -${m} DH`);
    return this.solde;
  },

  afficher() {
    resumeEl.textContent = `${this.titulaire} : ${this.solde} DH`;

    let html = "";
    for (let i = this.historique.length - 1; i >= 0; i--) {
      html += `<li>${this.historique[i]}</li>`;
    }
    historiqueEl.innerHTML = html;
  },
};

function lireMontant() {
  const valeur = montantEl.value.trim();
  const m = Number(valeur);

  if (valeur === "" || !Number.isFinite(m) || m <= 0) {
    return null;
  }
  return m;
}

function deposer() {
  const m = lireMontant();

  if (m === null) {
    erreurEl.textContent = "Montant invalide (nombre supérieur à 0)";
  } else {
    compte.deposer(m);
    erreurEl.textContent = "";
  }

  compte.afficher();
}

function retirer() {
  const m = lireMontant();

  if (m === null) {
    erreurEl.textContent = "Montant invalide (nombre supérieur à 0)";
  } else {
    const resultat = compte.retirer(m);

    if (resultat === "Solde insuffisant") {
      erreurEl.textContent = resultat;
    } else {
      erreurEl.textContent = "";
    }
  }

  compte.afficher();
}

document.getElementById("btn-deposer").addEventListener("click", deposer);
document.getElementById("btn-retirer").addEventListener("click", retirer);

document
  .getElementById("btn-actualiser")
  .addEventListener("click", compte.afficher.bind(compte));

compte.afficher();
