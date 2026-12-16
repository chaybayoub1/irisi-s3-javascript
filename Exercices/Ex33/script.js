const texteEl = document.getElementById("texte");
const erreurEl = document.getElementById("erreur");
const nbMotsEl = document.getElementById("nb-mots");
const uniquesEl = document.getElementById("uniques");
const plusLongEl = document.getElementById("plus-long");
const frequentEl = document.getElementById("frequent");
const inverseEl = document.getElementById("inverse");

function decouperEnMots(texte) {
  const propre = texte.trim().toLowerCase();
  if (propre === "") {
    return [];
  }
  return propre.split(/\s+/);
}

function analyser() {
  const mots = decouperEnMots(texteEl.value);

  if (mots.length === 0) {
    erreurEl.textContent = "Écris un texte";
    return;
  }

  erreurEl.textContent = "";

  const uniquesOrdre = mots.filter((mot, i) => mots.indexOf(mot) === i);

  const uniquesTries = [...uniquesOrdre].sort((a, b) => a.localeCompare(b, "fr"));

  const plusLong = mots.reduce((long, mot) => (mot.length > long.length ? mot : long), mots[0]);

  const nbOccurrences = (mot) => mots.filter((m) => m === mot).length;
  const frequent = uniquesOrdre.reduce(
    (meilleur, mot) => (nbOccurrences(mot) > nbOccurrences(meilleur) ? mot : meilleur),
    uniquesOrdre[0],
  );

  const inverse = [...mots].reverse().join(" ");

  nbMotsEl.textContent = `Mots : ${mots.length}`;
  uniquesEl.textContent = `Uniques : ${uniquesTries.join(", ")}`;
  plusLongEl.textContent = `Plus long : ${plusLong}`;
  frequentEl.textContent = `Plus fréquent : ${frequent} (${nbOccurrences(frequent)} fois)`;
  inverseEl.textContent = `Inversé : ${inverse}`;
}

document.getElementById("btn-analyser").addEventListener("click", analyser);
