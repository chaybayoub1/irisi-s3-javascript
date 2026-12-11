function analyser() {
  document.getElementById("message").textContent = "";
  document.getElementById("nb-car").textContent = "";
  document.getElementById("nb-mots").textContent = "";
  document.getElementById("plus-long").textContent = "";
  document.getElementById("occurrences").textContent = "";
  let texte = document.getElementById("texte").value.trim();
  let mot = document.getElementById("mot").value.trim();

  if (texte === "") {
    document.getElementById("message").textContent = "Entrez un texte";
    return;
  }

  let chars = texte.length;
  document.getElementById("nb-car").textContent = `Caractères : ${chars}`;

  let mots = texte.split(" ");
  document.getElementById("nb-mots").textContent = `Mots : ${mots.length}`;

  let plusLong = "";
  for (const motCourant of mots) {
    if (motCourant.length > plusLong.length) {
      plusLong = motCourant;
    }
  }
  document.getElementById("plus-long").textContent =
    `Plus long mot : ${plusLong}`;

  if (mot === "") {
    document.getElementById("occurrences").textContent =
      "Entrez un mot à chercher";
  } else {
    let occurrences = 0;
    let motMin = mot.toLowerCase();
    let texteMin = texte.toLowerCase();
    let position = texteMin.indexOf(motMin);
    while (position !== -1) {
      occurrences++;
      position = texteMin.indexOf(motMin, position + motMin.length);
    }

    document.getElementById("occurrences").textContent =
      `Occurrences : ${occurrences}`;
  }
}
