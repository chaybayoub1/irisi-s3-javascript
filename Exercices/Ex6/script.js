function evaluer(){

    document.getElementById('mention').innerHTML = ""
    document.getElementById('decision').innerHTML = ""



    const valeur = document.getElementById('note').value;
    const note = Number(valeur);
    
    if(valeur.trim() === ""){
        document.getElementById('mention').innerHTML = "Entrez une note";
        return ;
    }else if((note < 0 || note > 20)){
        document.getElementById('mention').innerHTML = "Note invalide (0 à 20)";
        return ;
    }else if(note >= 16){
        document.getElementById('mention').innerHTML = "Très bien";
    } else if (note >= 14){
        document.getElementById('mention').innerHTML = "Bien";
    }else if(note >= 10) {
        document.getElementById('mention').innerHTML = "Passable";
    }else {
        document.getElementById('mention').innerHTML = "Ajourné";
    }

    document.getElementById('decision').innerHTML = (note >= 10) ? "Admis" : "Ajourné";
   


}