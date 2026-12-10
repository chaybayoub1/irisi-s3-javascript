function verifier(){

    document.getElementById('type-jour').innerHTML = "";
    document.getElementById('statut').innerHTML = "";
    const valeurJour = document.getElementById('jour').value;
    const valeurHeure = document.getElementById('heure').value;

    switch(valeurJour){
        case "1":
        case "2":
        case "3":
        case "4":
        case "5": document.getElementById('type-jour').innerHTML = "Jour de cours"; break;
        case "6": document.getElementById('type-jour').innerHTML = "Samedi"; break;
        case "0": document.getElementById('type-jour').innerHTML = "Dimanche"; break;
        default : document.getElementById('type-jour').innerHTML = "Jour inconnu"; break;
   }

   const heure = Number(valeurHeure);
   const jour = Number(valeurJour);

   document.getElementById('statut').innerHTML = ((jour == 0) ? "Fermé" :(
    ((jour >= 1 && jour <= 5) && (heure >= 8 && heure < 18 )) || (jour == 6 && (heure >= 9 && heure < 13)) ? "Ouvert" : "Fermé"
   ));

   if((valeurHeure.trim() === "") || (heure < 0 || heure > 23) ){
    document.getElementById('statut').innerHTML = "Heure invalide";
   }





}