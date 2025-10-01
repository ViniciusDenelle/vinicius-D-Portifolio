const body = document.querySelector('body')
const cabeçalho = document.querySelector('header')
const nav = document.querySelector('nav')
const secaos = document.querySelectorAll('section')
const linksNav = document.querySelectorAll('.header__navegação__lista li a')

// navbar

// btn lightmode

const lightmode = document.querySelector('.header__navegação__menu li button')
const logo = document.querySelectorAll('.logo')

let lightmodeOn = false

lightmode.addEventListener('click', () =>{
    body.classList.toggle('light-mode')
    if(body.classList.contains('light-mode')){
        logo.forEach(l => l.src = 'imagens/logo preto.png')
    } else {
        logo.forEach(l => l.src = 'imagens/logo branca.png')
    }

    if(!lightmodeOn){
        localStorage.setItem('lightmode', true) 
    } else {
        localStorage.removeItem('lightmode')
    }

    lightmodeOn = !lightmodeOn
})

if(localStorage.getItem('lightmode')){
    body.classList.toggle('light-mode')
    logo.forEach(l => l.src = 'imagens/logo preto.png')
    lightmodeOn = !lightmodeOn
}

// fim btn lightmode

// btn idioma

const btnIdioma = document.querySelector('.btn-idioma')

if(window.location.pathname == "/index.html"){
    btnIdioma.style.setProperty('--background', "url('../imagens/bandeira-br.png')")
} else {
    btnIdioma.style.setProperty('--background', "url('../imagens/bandeira-eua.png')")
}

// fim btn idioma

// menu hamburguer

const btnHamburguer = document.querySelector('.menu__hamburguer')
const navegação = document.querySelector('.header__navegação__lista')


let menuHamburguerAberto = false

btnHamburguer.addEventListener('click', abrirMenu)

function abrirMenu(){
    
    btnHamburguer.classList.toggle('ativo')
    navegação.classList.toggle('aparecer-menu')
    nav.classList.remove('grudento')

    menuHamburguerAberto = !menuHamburguerAberto

}

// fechar menu ao clicar em um link

linksNav.forEach(link =>{

    link.addEventListener('click', () =>{
        
        if(navegação.classList.contains('aparecer-menu')){
            abrirMenu()
        }

    })

})

// fechar menu


cabeçalho.addEventListener('mouseleave', () =>{

    if(menuHamburguerAberto){
        btnHamburguer.classList.toggle('ativo')
        navegação.classList.remove('aparecer-menu')

        menuHamburguerAberto = !menuHamburguerAberto
    }

})

// fim fechar menu

// fim menu hamburguer

// menu transparente
  
window.onscroll = () =>{
    secaos.forEach(secao =>{
        let topo = window.scrollY
        let ofsset = secao.offsetTop - 100
        let altura = secao.offsetHeight
        let ID = secao.getAttribute('id')

        
        if(topo > ofsset && topo < ofsset + altura){
            linksNav.forEach(link =>{
                link.classList.remove('ativo')
            })
            document.querySelector('.header__navegação__lista li a[href="#'+ID+'"]').classList.add('ativo')
            
        }

    })
}

// fim meu transparente

//fim navbar

// começo hero section 

// começo texto transição

const texoTransicao = document.querySelector('.texto__transição')

setInterval(() => {
    texoTransicao.classList.toggle('mostrar')
}, 1000);
setInterval(() => {
    transição()
}, 2000);

let texoTransicaoIlustrador = true

function transição(){
    
    if(texoTransicaoIlustrador){
        mudarTexto('concept artist')
    } else {
        mudarTexto('ilustrador')
    }
    texoTransicaoIlustrador = !texoTransicaoIlustrador
}

function mudarTexto(conteudo){
        texoTransicao.innerHTML = conteudo
}

// fim texto transição

// fim hero section

// começo seção trabalhos

const modais = document.querySelectorAll('.trabalhos__area__modal')

function aparecerModal(id){

    let ID = 'modal' + id

    modais.forEach( modal =>{
        
        if(modal.id == ID){
            modal.classList.toggle("aparecer-modal")

        }
    })

}

const btnFecharModal = document.querySelectorAll('.modal__titulo span')

btnFecharModal.forEach(btn =>{
    btn.addEventListener('click', () =>{
        modais.forEach(e =>{
            e.classList.remove("aparecer-modal")
        })
    })
})

const scrollModal = document.querySelectorAll('.modal__conteudo')

scrollModal.forEach(modal =>{

    modal.addEventListener('scroll', modal =>{
    
        const imagem = document.querySelectorAll('.aparecer-modal .modal__imagen')
        const indicadores = document.querySelectorAll('.aparecer-modal .ponto')
    
        for(i = 0; i < imagem.length; i++ ){
            let offset = imagem[i].offsetLeft
    
            if(offset == modal.target.scrollLeft){
                indicadores.forEach( ponto => ponto.classList.remove('ativo') )
                indicadores[i].classList.add('ativo')
            }
        }
    
    })

})


// fim seção trabalhos

// começo secao contato

// começo function copiar

const info = document.querySelectorAll('.formulario__info span span')

info.forEach(e =>{
    let informação = ''
    let idSpan = e.getAttribute('id')
    e.addEventListener('click', e => {

        if(idSpan == 'Cnumero'){
            informação = '+55 (19)98144-0088'
        } else {
            informação = 'viniciusdenelle.c@gmail.com'
        }

        navigator.clipboard.writeText(informação)

        let icone = document.querySelector('#'+idSpan+' i')
        // let txtConfirm = document.querySelector('#p'+idSpan+'')

        icone.className = 'fa fa-solid fa-check' 
        // txtConfirm.classList.add('aparecer-txt-confirmação')

        setTimeout(() => {
            // txtConfirm.classList.remove('aparecer-txt-confirmação')
            icone.className = 'fa fa-solid fa-copy'
        }, 2000);
    })
})

// fim function copiar

// começo modal                                                                                                                                                                                                              

const modalEmailS = document.querySelector('#modalSucesso')
const modalEmailI = document.querySelector('#modalInvalido')

function verificar(name){

    if(name == '' || name == undefined || name == null){
        return false
    } else {
        return true
    }

}

function verificarEmail(email){

    let emailValido = true

    if(verificar(email)){
        email.includes('@') ? emailValido = true : emailValido = false
    }

    return emailValido
}

function mandarEMail(){

    let name = document.getElementById('nomeFormulario').value
    let email = document.getElementById('emailFormulario').value
    let mensagem = document.getElementById('mensagemFormulario').value

    let parms = {
        name : document.getElementById('nomeFormulario').value,
        email : document.getElementById('emailFormulario').value,
        mensagem : document.getElementById('mensagemFormulario').value
    }

    if(verificar(name) && verificarEmail(email) && verificar(mensagem)){
         emailjs.send("service_vmqh8k1", "template_nl9hkeg", parms).then(modalEmailS.classList.add('aparecer-modal-email'))
    } else {
        modalEmailI.classList.add('aparecer-modal-email')
    }
    

}

// fim modal

// começo btn fechar modal

const btnFecharModalEmail = document.querySelectorAll('.modal__email span')

btnFecharModalEmail.forEach(btn =>{
    btn.addEventListener('click', () =>{
        modalEmailS.classList.remove('aparecer-modal-email')
        modalEmailI.classList.remove('aparecer-modal-email')
    })
})

// fim secao contato
