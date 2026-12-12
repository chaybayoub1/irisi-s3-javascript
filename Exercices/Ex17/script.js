const erreurEl = document.getElementById("erreur");
const moyenneEl = document.getElementById("moyenne");
const mentionEl = document.getElementById("mention");

function noteValide(valeur) {
  if (valeur === "") return false;
  const n = Number(valeur);
  return Number.isFinite(n) && n >= 0 && n <= 20;
}

function calculerMoyenne(...notes) {
  let somme = 0;
  for (const n of notes) {
    somme += n;
  }
  return somme / notes.length;
}

function mention(moyenne) {
  if (moyenne < 10) return "Ajourné";
  if (moyenne < 12) return "Passable";
  if (moyenne < 14) return "Assez bien";
  if (moyenne < 16) return "Bien";
  return "Très bien";
}

document.getElementById("btn-calculer").addEventListener("click", () => {
  const valeurs = ["note1", "note2", "note3"].map((id) =>
    document.getElementById(id).value.trim(),
  );

  erreurEl.textContent = "";
  moyenneEl.textContent = "";
  mentionEl.textContent = "";

  if (!valeurs.every(noteValide)) {
    erreurEl.textContent = "Notes invalides (0 à 20)";
    return;
  }

  const [note1, note2, note3] = valeurs.map(Number);
  const moyenne = calculerMoyenne(note1, note2, note3);

  moyenneEl.textContent = `Moyenne : ${moyenne.toFixed(2)} / 20`;
  mentionEl.textContent = `Mention : ${mention(moyenne)}`;
});
