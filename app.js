
//Manipular o DOM com JS.

/*
    Para alterar de uma tag por meio do JS, usa-se a palavra reservada "document" seguida do método 
    que obtém a tag desejável como nas variáveis criadas abaixo.

    let titulo = document.querySelector('h1');
    let paragrafo = document.querySelector('p');

*/

let numeroSecreto = gerarValorAleatorio();
let tentativas = 1;
//let numeroSecreto = 7;



/*
   É possível atribuir valores nas tags dentro do HTML através da palavra reservada 'innerHtml'.
   O innerHtml irá reconhcer tudo que está dentro do HTML e a partir disso têm-se acesso a todo
   HTML para realizar as alterações desejadas. 

   titulo.innerHTML = 'Advinhe o número!';
   paragrafo.innerHTML = 'Digite um valor entre 1 e 10!';

*/
exibirMensagemJogo();





//Funcões

function verificarPalpite(){
    //console.log(numeroSecreto);
    //console.log(numeroPalpite == numeroSecreto);

    let numeroPalpite = document.querySelector('input').value;
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} `; 

        if(numeroPalpite == numeroSecreto){

            exibirTexto('h1', 'Acertou!');
            exibirTexto('p', `Você descobriu! ${numeroSecreto} é o número secreto.`);
            exibirTexto('p', mensagemTentativa);
            document.getElementById('reiniciar').removeAttribute('disabled');


        }else{

            if (numeroPalpite > numeroSecreto) {
                exibirTexto('p', `O número secreto é menor.`);
            } else {
                exibirTexto('p', `O número secreto é maior.`);
            }

            tentativas++;
        }
        
        limparCampos();

}

function exibirTexto(tag, texto){
    
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

}

function exibirMensagemJogo(){

    exibirTexto('h1', 'Advinhe o número!');
    exibirTexto('p', 'Digite um valor entre 1 e 10!');

}

function gerarValorAleatorio(){
    return parseInt(Math.random() * 10 + 1 );
}

function limparCampos(){
    numeroPalpite = document.querySelector('input');
    numeroPalpite.value = " ";
}

function reiniciarPartida(){

    numeroSecreto = gerarValorAleatorio();
    limparCampos();

    tentativas = 1;
    exibirMensagemJogo();
    
    document.getElementById('reiniciar').setAttribute('disabled', true);
}















