function convertir() {
  for (const p of document.querySelectorAll(".results p")) {
    p.textContent = "";
  }

  const input = document.getElementById("nombre").value.trim();

  if (input === "") {
    document.getElementById("message").textContent = "Entrez un nombre";
    return;
  }

  const nombre = Number(input);

  if (!Number.isInteger(nombre) || nombre < 0 || nombre > 1e6) {
    document.getElementById("message").textContent =
      "Entrez un entier entre 0 et 1000000";
    return;
  }

  const binaire = nombre.toString(2);

  document.getElementById("parite").textContent =
    `Parité : ${(nombre & 1) === 0 ? "pair" : "impair"}`;

  document.getElementById("binaire").textContent = `Binaire : ${binaire}`;

  document.getElementById("octal").textContent =
    `Octal : ${nombre.toString(8)}`;

  document.getElementById("hexa").textContent =
    `Hexadécimal : ${nombre.toString(16).toUpperCase()}`;

  let n = nombre;
  let compteur = 0;
  while (n > 0) {
    compteur += n & 1;
    n >>= 1;
  }
  document.getElementById("bits").textContent = `Bits à 1 : ${compteur}`;
  document.getElementById("retour").textContent =
    `Retour : ${parseInt(binaire, 2)}`;
}
