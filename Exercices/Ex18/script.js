const erreurEl = document.getElementById("erreur");
const resultatEl = document.getElementById("resultat");
const compteurEl = document.getElementById("compteur");

let compteur = 0;

function doubler(n) {
  return n * 2;
}
const carre = function (n) {
  return n * n;
};
const moitie = (n) => n / 2;

function appliquer(n, operation) {
  return operation(n);
}

function traiter(op) {
  const n = document.getElementById("nombre").value.trim();

  if (n === "" || !Number.isFinite(Number(n))) {
    erreurEl.textContent = "Veuillez entrer un nombre";
    resultatEl.textContent = "";
    return;
  }

  erreurEl.textContent = "";

  const nombre = Number(n);
  resultatEl.textContent = `${op.name}(${nombre}) = ${appliquer(nombre, op)}`;

  compteur++;
  compteurEl.textContent = `Opérations effectuées : ${compteur}`;
}

document
  .getElementById("btn-doubler")
  .addEventListener("click", () => traiter(doubler));
document
  .getElementById("btn-carre")
  .addEventListener("click", () => traiter(carre));
document
  .getElementById("btn-moitie")
  .addEventListener("click", () => traiter(moitie));
