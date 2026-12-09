// Exercice 3 : JS Syntax & Variables

const nomBoutique = "Atlas Tech";
let prix = 150.0;
let quantite = 3;

let prixTotal = prix * quantite ;
document.getElementById("titre-boutique").textContent = nomBoutique;
document.getElementById("details-commande").innerText = "" + quantite + " articles x " + 150 +" DH";
document.getElementById("resultat-total").innerText = prixTotal + " DH";
console.log(prixTotal);
/*
nomBoutique = "ghadi yw9a3 lik erreur";
type dyal erreur : Uncaught TypeError: Assignment to constant variable.
*/