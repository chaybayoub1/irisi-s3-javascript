"use strict";

const TVA = 0.2;

const prixEl = document.getElementById("prix");
const quantiteEl = document.getElementById("quantite");
const codeEl = document.getElementById("code");
const erreurEl = document.getElementById("erreur");
const sousTotalEl = document.getElementById("sous-total");
const remiseEl = document.getElementById("remise");
const tvaEl = document.getElementById("tva");
const totalEl = document.getElementById("total");

function calculerPanier(prix, quantite, code) {
  const sousTotal = prix * quantite;

  function calculerRemise() {
    switch (code) {
      case "PROMO10":
        return sousTotal * 0.1;
      case "PROMO20":
        return sousTotal * 0.2;
      default:
        return 0;
    }
  }

  function calculerTva() {
    return (sousTotal - remise) * TVA;
  }

  const remise = calculerRemise();
  const tva = calculerTva();
  const total = sousTotal - remise + tva;

  return { sousTotal, remise, tva, total };
}

function calculer() {
  const prixBrut = prixEl.value.trim();
  const quantiteBrute = quantiteEl.value.trim();
  const prix = Number(prixBrut);
  const quantite = Number(quantiteBrute);
  const code = codeEl.value.trim().toUpperCase();

  if (
    prixBrut === "" ||
    !Number.isFinite(prix) ||
    prix <= 0 ||
    quantiteBrute === "" ||
    !Number.isInteger(quantite) ||
    quantite < 1 ||
    quantite > 1000
  ) {
    erreurEl.textContent = "Prix ou quantité invalide";
    return;
  }

  if (code !== "" && code !== "PROMO10" && code !== "PROMO20") {
    erreurEl.textContent = "Code inconnu";
    return;
  }

  erreurEl.textContent = "";

  const { sousTotal, remise, tva, total } = calculerPanier(prix, quantite, code);

  sousTotalEl.textContent = `Sous-total : ${sousTotal.toFixed(2)} DH`;
  remiseEl.textContent =
    remise === 0
      ? "Remise : 0.00 DH"
      : `Remise : -${remise.toFixed(2)} DH`;
  tvaEl.textContent = `TVA (${Math.round(TVA * 100)} %) : ${tva.toFixed(2)} DH`;
  totalEl.textContent = `Total : ${total.toFixed(2)} DH`;
}

document.getElementById("btn-calculer").addEventListener("click", calculer);
