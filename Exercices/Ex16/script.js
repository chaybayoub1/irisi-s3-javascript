function calculer() {
  for (const p of document.querySelectorAll(".results p")) {
    p.textContent = "";
  }

  const input = document.getElementById("n").value.trim();

  if (input === "") {
    document.getElementById("message").textContent = "Entrez un nombre";
    return;
  }

  const n = Number(input);

  if (!Number.isInteger(n) || n < 0 || n > 30) {
    document.getElementById("message").textContent =
      "Entrez un entier entre 0 et 30";
    return;
  }

  let resultatNumber = 1;
  let resultatBigInt = 1n;

  for (let i = 1; i <= n; i++) {
    resultatNumber *= i;
    resultatBigInt *= BigInt(i);
  }

  document.getElementById("fact-number").textContent =
    `Number : ${resultatNumber}`;
  document.getElementById("fact-bigint").textContent =
    `BigInt : ${resultatBigInt}`;
  const fiable = Number.isSafeInteger(resultatNumber) ? "oui" : "non";
  document.getElementById("fiable").textContent = `Number fiable : ${fiable}`;
}
