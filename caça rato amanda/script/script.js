function minhaFuncao() {
    var auxiliar = prompt(" um número: ")

    switch(auxiliar){
        case "1":
            document.getElementById("um").innerHTML = '<img src="../img/cachorrinho danado.jpg">'    
            break;
        case "2":
            document.getElementById("dois").innerHTML = '<img src="../img/silly gatinho.jpg">'
            break;
        case "3":
            document.getElementById("tres").innerHTML = '<img src="../img/gatinho bravo.jpg">'    
            break;
        case "4":
            document.getElementById("quatro").innerHTML = '<img src="../img/gatinho feliz.jpg">'    
            break;
        case "5":
            document.getElementById("cinco").innerHTML = '<img src="../img/gatinho tendo neurose religiosa.jpg">'  
            break;    
        case "6":
            document.getElementById("seis").innerHTML = '<img src="../img/gatinho waaa.jpg">'  
            break;
        default:
            alert("NÚMERO INVÁLIDO!")
    }
}

function limpar(){
    window.location.reload();
}

