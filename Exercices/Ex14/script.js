function calculer() {
  for (const p of document.querySelectorAll(".results p")) {
    p.textContent = "";
  }

  const inputPrixUnitaireHT = document.getElementById("prix").value.trim();
  const inputQuantite = document.getElementById("quantite").value.trim();
  const inputTVA = document.getElementById("tva").value.trim();

  if (inputPrixUnitaireHT === "" || inputQuantite === "" || inputTVA === "") {
    document.getElementById("message").textContent =
      "Remplissez tous les champs";
    return;
  }

  const prix = Number(inputPrixUnitaireHT);
  const quantite = Number(inputQuantite);
  const tva = Number(inputTVA);

  if (Number.isNaN(prix) || Number.isNaN(quantite) || Number.isNaN(tva)) {
    document.getElementById("message").textContent =
      "Valeurs numériques uniquement";
    return;
  }

  if (
    prix <= 0 ||
    !Number.isInteger(quantite) ||
    quantite < 1 ||
    tva < 0 ||
    tva > 100
  ) {
    document.getElementById("message").textContent = "Valeurs hors limites";
    return;
  }

  const ht = prix * quantite;
  const montantTVA = (ht * tva) / 100;
  const ttc = ht + montantTVA;

  document.getElementById("ht").textContent =
    `Total HT : ${ht.toFixed(2)} DH`;

  document.getElementById("tva-montant").textContent =
    `TVA (${tva}%) : ${montantTVA.toFixed(2)} DH`;

  document.getElementById("ttc").textContent =
    `Total TTC : ${ttc.toFixed(2)} DH`;
}
