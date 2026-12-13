"use strict";

const numeroEl = document.getElementById("numero");
const rappelsEl = document.getElementById("rappels");

let compteur = 0;

afficherNumero();

function afficherNumero() {
  numeroEl.textContent = "Ticket n° " + compteur;
}

function nouveauTicket() {
  compteur = compteur + 1;
  afficherNumero();
}

function lancerRappels() {
  rappelsEl.textContent = "";
  for (let i = 1; i <= 3; i++) {
    setTimeout(() => {
      rappelsEl.textContent += "Rappel " + i + " ; ";
    }, i * 500);
  }
}

function remettreAZero() {
  compteur = 0;
  rappelsEl.textContent = "";
  afficherNumero();
}

document.getElementById("btn-ticket").addEventListener("click", nouveauTicket);
document.getElementById("btn-rappels").addEventListener("click", lancerRappels);
document.getElementById("btn-reset").addEventListener("click", remettreAZero);
