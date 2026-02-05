const frasesMotivacionais = [
    "Um dia difícil não apaga a disciplina que você construiu.",
    "Constância vence a motivação quando a motivação falha.",
    "Você não precisa estar no seu melhor, só precisa continuar.",
    "O progresso silencioso ainda é progresso.",
    "A versão que você quer ser é construída nos dias comuns."
];

//Funciona como a memória para salvar o último indice.
let ultimoIndice = -1;

function sortearFrase(lista) {

    //Aqui começamos com o indice sorteado sendo o valor da variavel ultimoIndice
    let indiceSorteado = ultimoIndice;

    //Verificamos se o indice sorteado é igual ao último, se sim, o indice é sorteado novamente
    while (indiceSorteado === ultimoIndice) {
        indiceSorteado = Math.floor(Math.random() * lista.length);
    }

    //Atualizamos a variavel ultimoIndice
    ultimoIndice = indiceSorteado;

    let fraseSorteada = lista[indiceSorteado];

    document.getElementById('frase').innerHTML = fraseSorteada;
}