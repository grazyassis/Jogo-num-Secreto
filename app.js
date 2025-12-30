//criando uma variavel
//manipulando o html pelo documento

// let titulo = document.querySelector('h1'); //selecionando a parte

//manipulando o titulo
//titulo.innerHTML = 'Jogo do Número Secreto';

//passando as orientações no paragrafo a baixo
//let paragrafo =document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um número entre 1 e 10';

//criando variavel
let numerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAletório();
let tentativas = 1;

//outra maneira de forma mais simplificada
function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2} );
}

// chamando função 
function exibirMensagemInicial(){
exibirTextoNaTela('h1','Jogo do Número Secreto' );
exibirTextoNaTela('p','Escolha um número entre 1 e 10');
}
exibirMensagemInicial();
//dando função ao botao chutar
function verificarChute(){
    let chute = document.querySelector('input').value;

    if (chute==numeroSecreto){
    exibirTextoNaTela('h1', 'Acertou!!');
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
    exibirTextoNaTela('p',mensagemTentativa);
    
    document.getElementById('reiniciar').removeAttribute('disabled');
    } else { 
        if(chute> numeroSecreto){
            exibirTextoNaTela('p','O número secreto é menor');
        } else {
            exibirTextoNaTela('p','O número secreto é maior');
        }
        tentativas++; //somando o numero de tentativas
        limparCampo();
    }
}

function gerarNumeroAletório(){
    let numeroEscolhido = parseInt(Math.random()* numeroLimite + 1);
    let quantidadeDeElementosNaLista = numerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite ) {
        numerosSorteados = [];
    }

    if (numerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAletório();
    } else { numerosSorteados.push
        return numeroEscolhido;
    }

}
function limparCampo(){
    chute=document.querySelector('input');
    chute.value='';
}
function reiniciarJogo(){
    numeroSecreto=gerarNumeroAletório();
    limparCampo();
    tentativas=1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true)
}

