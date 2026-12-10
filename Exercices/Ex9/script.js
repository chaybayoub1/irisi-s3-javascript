function analyser(){

    document.getElementById('nb').innerHTML = "";
    document.getElementById('moyenne').innerHTML = "";
    document.getElementById('max').innerHTML = "";
    document.getElementById('admis').innerHTML = "";
    document.getElementById('echec').innerHTML = "";

 
    const notes = [12, 7, "ABS", 15, 9, 18, 20, 3];

    //pour les tests
    //const notes = ["ABS", "ABS"];
    //const notes = [14, 16, 12];
    //const notes = [0, "0"];

    let nombreValide = 0;
    let somme = 0;
    let max = 0;
    let nombreAdmis = 0;
    

    for(const note of notes){

        if(typeof note !== "number"){
            continue;
        }

        nombreValide++;

        somme += note;

        if(note>=max){
            max = note;
        }

        if(note>=10){
            nombreAdmis++;
        }
    }

    if(nombreValide === 0){
        document.getElementById('moyenne').innerHTML = `Moyenne : Aucune note valide`;
        return;
    }

    let premierEchec = -1;
    for(let i=0 ; i<notes.length; i++){

        if(typeof notes[i] !== "number"){
            continue;
        }

        if(notes[i] < 10){
            premierEchec = i;
            break;
        }
    }

    document.getElementById('nb').innerHTML = `Notes valides : ${nombreValide}`;
    document.getElementById('moyenne').innerHTML = `Moyenne : ${somme/nombreValide}`;
    document.getElementById('max').innerHTML = `Meilleure note : ${max}`;
    document.getElementById('admis').innerHTML = `Admis : ${nombreAdmis}`;
    document.getElementById('echec').innerHTML = (premierEchec === -1 ) ? `Aucun échec` : `Premier échec : indice ${premierEchec}`;

}