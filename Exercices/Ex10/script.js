function calculer(){

    document.getElementById('resultat').innerHTML = "";
    
    const inputCapital = document.getElementById('capital').value;
    const inputTaux = document.getElementById('taux').value;
    const capital = Number(inputCapital);
    const taux = Number(inputTaux);

    if(inputCapital.trim() === "" || inputTaux.trim() === "" || capital <= 0 || (taux < 1 || taux > 100)){
        document.getElementById('resultat').innerHTML = "Valeurs invalides";
        return ;
    }

    let montant = capital;
    let nombreAnnee = 0;
    let capitalDouble = capital * 2;
    while(montant < capitalDouble){
        montant *=1 + taux/100 ;
        nombreAnnee++;
    }

    document.getElementById('resultat').innerHTML = (nombreAnnee === 1) ? "Capital doublé en 1 an" : `Capital doublé en ${nombreAnnee} ans`;
}