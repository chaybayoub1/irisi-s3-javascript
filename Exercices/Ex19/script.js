const erreurEl = document.getElementById("erreur");
const htEl = document.getElementById("ht");
const remiseMontantEl = document.getElementById("remise-montant");
const ttcEl = document.getElementById("ttc");

const TVA = 1.2;

function calculerTotal(prix, quantite = 1, remise = 0) {
  const ht = prix * quantite;
  const remiseMontant = (ht * remise) / 100;
  const ttc = (ht - remiseMontant) * TVA;
  return { ht, remiseMontant, ttc };
}

function lireOptionnel(id) {
  const valeur = document.getElementById(id).value.trim();
  return valeur === "" ? undefined : Number(valeur);
}

function afficherErreur(message) {
  erreurEl.textContent = message;
  htEl.textContent = "";
  remiseMontantEl.textContent = "";
  ttcEl.textContent = "";
}

document.getElementById("btn-total").addEventListener("click", () => {
  const prixBrut = document.getElementById("prix").value.trim();
  const prix = Number(prixBrut);
  const quantite = lireOptionnel("quantite");
  const remise = lireOptionnel("remise");

  if (prixBrut === "" || !Number.isFinite(prix) || prix <= 0) {
    afficherErreur("Prix invalide (obligatoire et supérieur à 0)");
    return;
  }

  if (quantite !== undefined && (!Number.isInteger(quantite) || quantite < 1)) {
    afficherErreur("Quantité invalide (entier ≥ 1)");
    return;
  }

  if (
    remise !== undefined &&
    (!Number.isFinite(remise) || remise < 0 || remise > 100)
  ) {
    afficherErreur("Remise invalide (entre 0 et 100)");
    return;
  }

  erreurEl.textContent = "";

  const { ht, remiseMontant, ttc } = calculerTotal(prix, quantite, remise);

  htEl.textContent = `HT : ${ht.toFixed(2)}`;
  remiseMontantEl.textContent = `Remise : ${remiseMontant.toFixed(2)}`;
  ttcEl.textContent = `TTC : ${ttc.toFixed(2)}`;
});
