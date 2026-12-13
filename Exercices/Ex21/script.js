const messageEl = document.getElementById("message");
const erreurEl = document.getElementById("erreur");
const notificationEl = document.getElementById("notification");
const infoEl = document.getElementById("info");

const DUREE = 3; 

let timeoutId = null; 
let intervalId = null;

function arreterTimers() {
  clearTimeout(timeoutId);
  clearInterval(intervalId);
  timeoutId = null;
  intervalId = null;
}

function afficher() {
  const message = messageEl.value.trim();

  if (message === "") {
    erreurEl.textContent = "Écrivez un message";
    return;
  }

  erreurEl.textContent = "";

  arreterTimers();

  let restant = DUREE;
  notificationEl.textContent = message;
  infoEl.textContent = `Disparition dans ${restant} s`;

  intervalId = setInterval(() => {
    restant--;
    if (restant > 0) {
      infoEl.textContent = `Disparition dans ${restant} s`;
    }
  }, 1000);

  timeoutId = setTimeout(() => {
    notificationEl.textContent = "";
    infoEl.textContent = "Notification disparue";
    arreterTimers();
  }, DUREE * 1000);
}

function effacer() {
  arreterTimers();
  notificationEl.textContent = "";
  infoEl.textContent = "";
}

document.getElementById("btn-afficher").addEventListener("click", afficher);
document.getElementById("btn-effacer").addEventListener("click", effacer);
