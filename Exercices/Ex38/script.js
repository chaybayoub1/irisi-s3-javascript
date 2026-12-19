const serviceEl = document.getElementById("service");
const btnTicketEl = document.getElementById("btn-ticket");
const btnAppelerEl = document.getElementById("btn-appeler");
const btnResetEl = document.getElementById("btn-reset");
const erreurEl = document.getElementById("erreur");
const infoEl = document.getElementById("info");
const appelEl = document.getElementById("appel");
const fileEl = document.getElementById("file");
const nbAttenteEl = document.getElementById("nb-attente");

const TAILLE_MAX = 5;

function* numeros() {
  let n = 1;
  while (true) yield n++;
}

const compteurs = new Map();   
const file = [];              

function effacerMessages() {
  erreurEl.textContent = "";
  infoEl.textContent = "";
}

function afficher() {
  const lignes = file.map(ticket => {
    const li = document.createElement("li");
    li.textContent = ticket;
    return li;
  });
  fileEl.replaceChildren(...lignes);
  nbAttenteEl.textContent = `En attente : ${file.length}`;
}

function nouveauTicket() {
  effacerMessages();

  if (file.length >= TAILLE_MAX) {
    erreurEl.textContent = `File pleine (${TAILLE_MAX} maximum)`;
    return;
  }

  const lettre = serviceEl.value;
  if (!compteurs.has(lettre)) {
    compteurs.set(lettre, numeros());     
  }
  const numero = compteurs.get(lettre).next().value;

  const ticket = `${lettre}-${String(numero).padStart(3, "0")}`;
  file.push(ticket);

  infoEl.textContent = `Ticket ${ticket} créé`;
  afficher();
}

function appeler() {
  effacerMessages();

  if (file.length === 0) {
    infoEl.textContent = "Personne en attente";
    return;
  }

  appelEl.textContent = `Ticket appelé : ${file.shift()}`;
  afficher();
}

function reinitialiser() {
  effacerMessages();
  file.splice(0);
  compteurs.clear();
  appelEl.textContent = "Ticket appelé : -";
  infoEl.textContent = "File réinitialisée";
  afficher();
}

btnTicketEl.addEventListener("click", nouveauTicket);
btnAppelerEl.addEventListener("click", appeler);
btnResetEl.addEventListener("click", reinitialiser);

appelEl.textContent = "Ticket appelé : -";
afficher();
