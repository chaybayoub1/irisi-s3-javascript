const etudiant = {nom: "Sara", note: null, adresse: { ville: "Marrakech" }, surnom: ""};
document.getElementById("nom").textContent = etudiant.nom;
document.getElementById("note").textContent = etudiant.note ?? "Pas de note";
document.getElementById("ville").textContent = etudiant.adresse?.ville || "Ville inconnue";
document.getElementById("surnom").textContent = etudiant.surnom || "Aucun surnom";

