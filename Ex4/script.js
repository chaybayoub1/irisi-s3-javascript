function comparer(){
    const note1 = Number(document.getElementById("note1").value);
    const note2 = Number(document.getElementById("note2").value);

    document.getElementById("somme").innerHTML =  note1 + note2 ;
    document.getElementById("moyenne").innerHTML =  (note1 + note2)/2 ;
    document.getElementById("max").innerHTML = (note1 === note2) ? "Notes égales" : (note1 > note2 ? note1 : note2 ) ;
    document.getElementById("validation").innerHTML = (note1 + note2)/2 >= 10 ? "Validé" : " Non validé";
    

}