# 💡 Gerador de Frases Motivacionais

Este é um exercício prático de JavaScript focado em lógica de programação e manipulação do DOM. O objetivo foi dar funcionalidade a uma página estática, criando um sistema de sorteio aleatório.

## 🧠 O Desafio (Lógica)

O layout (HTML/Bootstrap) serviu como base, e meu foco foi desenvolver o **algoritmo de sorteio** com uma regra de negócio específica: **Não repetir a mesma frase duas vezes seguidas.**

Para isso, utilizei:
- `Math.random()` e `Math.floor()` para gerar índices aleatórios.
- Manipulação de **Arrays** para acessar as frases.
- Variável de controle (`ultimoIndice`) para comparar o sorteio atual com o anterior.
- Lógica de loop (`while`) para forçar um novo sorteio caso o número se repita.

## 💻 O Código Principal

Abaixo, a lógica que desenvolvi para garantir que a experiência do usuário seja fluida:

```javascript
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
```

## 🛠️ Tecnologias Utilizadas
- JavaScript (ES6): Lógica e interatividade.
- HTML5: Estrutura semântica.
- Bootstrap 4: Estilização e responsividade.