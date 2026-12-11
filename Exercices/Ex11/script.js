function formater() {
  document.getElementById("message").textContent = "";
  document.getElementById("propre").textContent = "";
  document.getElementById("initiales").textContent = "";
  document.getElementById("email").textContent = "";
  document.getElementById("longueur").textContent = "";

  let input = document.getElementById("saisie").value.trim();
  let tableauNom = input.split(" ");

  if (tableauNom.length !== 2) {
    document.getElementById("message").textContent =
      "Entrez prénom et nom (2 mots)";
  } else {
    let prenom = tableauNom[0];
    let nom = tableauNom[1];

    document.getElementById("propre").textContent =
      "Nom : " +
      prenom[0].toUpperCase() +
      prenom.slice(1).toLowerCase() +
      " " +
      nom.toUpperCase();
    document.getElementById("initiales").textContent =
      "Initiales : " + prenom[0].toUpperCase() + "." + nom[0].toUpperCase() + ".";
    let email = prenom.toLowerCase() + "." + nom.toLowerCase() + "@exemple.ma";
    document.getElementById("email").textContent = "Email : " + email;
    document.getElementById("longueur").textContent =
      "Longueur : " + input.length;
  }
}