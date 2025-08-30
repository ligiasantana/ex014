function carregar(){
    var msg = window.document.getElementById('msg')
    var foto = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = ` Agora são ${hora} horas`
    if (hora >= 0 && hora < 12){
        //Bom Dia!
        foto.src = 'imgs/manha.png'
        document.body.style.background = '#fce88a'
        msg.innerHTML += '. Bom dia!'
    }else if (hora >= 12 && hora < 18){
        //Boa tarde!
        foto.src = 'imgs/tarde.png'
        document.body.style.backgroundColor = '#8390a0'
        msg.innerHTML += '. Boa tarde!'
    }else{
        //Boa noite!
        foto.src = 'imgs/noite.png'
        document.body.style.background = '#928c8cff'
        msg.innerHTML += '. Boa noite!'
    }
}