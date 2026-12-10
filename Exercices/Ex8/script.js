function afficher(){

    document.getElementById('message').innerHTML = "";
        document.getElementById('resultat').innerHTML = "" ;
        document.getElementById('somme').innerHTML = "";



    const input = document.getElementById('nombre').value;
    const nombre = Number(input);

    let resultat = "";
    let somme = 0;

        if(input.trim() === "" || !Number.isInteger(nombre) || (nombre < 1 || nombre > 20)){
        document.getElementById('message').innerHTML = "Entrez un entier entre 1 et 20";
    } else {
        for(let i=1; i<=10; i++){
        resultat += `<li>${nombre} x ${i} = ${nombre * i}</li>`;
        somme += nombre * i ;
    }
        document.getElementById('resultat').innerHTML = resultat ;
        document.getElementById('somme').innerHTML = `Somme : ${somme}`;
    }


    
}