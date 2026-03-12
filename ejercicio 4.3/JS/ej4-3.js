function comprobar(){

let nota = document.getElementById("nota").value;


if(nota < 0) {
    document.getElementById("output").innerHTML = "NOTA NEGATIVA"

}else if(nota < 5){
    document.getElementById("output").innerHTML = "SUSPÉS"

}else if(nota < 6){
    document.getElementById("output").innerHTML = "APROVAT"

}else if(nota < 7){
    document.getElementById("output").innerHTML = "BÉ"

    
}else if(nota < 9){
    document.getElementById("output").innerHTML = "NOTABLE"

    
}else if(nota <= 10){
    document.getElementById("output").innerHTML = "EXCEL·LENT"

    }else {
    document.getElementById("output").innerHTML = "NOTA INVÀL"
    }
}
