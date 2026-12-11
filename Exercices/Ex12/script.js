function verifier() {
  document.getElementById("force").textContent = "";
  document.getElementById("criteres").textContent = "";
  let mdp = document.getElementById("mdp").value;

  if (mdp === "") {
    document.getElementById("force").textContent = "Entrez un mot de passe";
    return;
  }

  let aLongueur = mdp.length >= 8;
  let aChiffre = false;
  let aMaj = false;
  let sansEspace = !mdp.includes(" ");

  for (const c of mdp) {
    if (c >= "0" && c <= "9") aChiffre = true;
    if (c >= "A" && c <= "Z") aMaj = true;
  }

  let force =
    (aLongueur ? 1 : 0) +
    (aChiffre ? 1 : 0) +
    (aMaj ? 1 : 0) +
    (sansEspace ? 1 : 0);

  let criteres = "";
  criteres += `<li>${aLongueur ? "✔" : "✘"} 8 caractères minimum</li>`;
  criteres += `<li>${aChiffre ? "✔" : "✘"} Au moins un chiffre</li>`;
  criteres += `<li>${aMaj ? "✔" : "✘"} Au moins une majuscule</li>`;
  criteres += `<li>${sansEspace ? "✔" : "✘"} Aucun espace</li>`;

  document.getElementById("criteres").innerHTML = criteres;
  document.getElementById("force").textContent = `Force : ${force === 4 ? "Fort" : force === 3 ? "Moyen" : "Faible"}`;
}
