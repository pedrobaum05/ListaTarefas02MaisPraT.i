// ------------------------------------- EXERCISES01 ------------------------------------------ //
/*
*Peça ao usuário um número e exiba sua tabuada completa (de 1 a 10) usando um
*laço for. Em seguida, pergunte se ele deseja ver outra tabuada e repita enquanto
*a resposta for "sim".
*/

const promptSync = require('prompt-sync')
const prompt = promptSync()

/*
let resposta = 'sim'
 
//Repete enquanto o usuário quiser ver outra tabuada
while (resposta === "sim") {
    let numero = Number(prompt('Digite um número (de 1 a 10) que exiba uma tabuada: '))

//Vai analisar/percorrer os multiplicadores de 1 até 10
for (let i = 1; i <= 10; i++) {
    console.log(`A sua tabuada de  ${numero} x ${i} = ${numero * i} `)
//Só poder usar o ${}(Template String) com crase ``. Mistura texto com variáveis
}

resposta = prompt('Deseja ver outra tabuada? (sim/não): ')

}
*/

// ------------------------------------- EXERCISES02 ------------------------------------------ //
/*
*Leia um número inteiro positivo e, usando um laço while, calcule e exiba quantos
*dígitos ele possui. Trate o caso do número zero (que possui 1 dígito).
*/

/*
let numero = Number(prompt('Digite um número inteiro positivo: '))
let contadorDigitos = 0

if (numero === 0){
    console.log('O numero 0 possui 1 dígito')
}else{
//Repete enquanto ainda houver dígitos para contar
    while (numero > 0) {
//Remove o último dígito dividindo por 10
    numero = Math.floor(numero / 10)
    contadorDigitos++
}
//Vai mostrar a quantidade total de dígitos encontrados 
  console.log(`O número digitado possui ${contadorDigitos} dígitos`)
}
*/

// ------------------------------------- EXERCISES03 ------------------------------------------ //
/*
*Peça ao usuário quantos termos da sequência de Fibonacci deseja ver e exiba-os
*usando um laço for. Exemplo: 1, 1, 2, 3, 5, 8, 13...
*/

/*
//Sequência Fibonacci é a soma dos números Naturais, a partir do terceiro número. (Soma os dois números anteriores)
let termosDaSequencia = Number(prompt('Digite a quantidade de termos que deseja ver da sequência Fibonacci: '))
let primeiroNumero = 1
let segundoNumero = 1
let proximoNumero = 0

//Percorre a quantidade de termos que o usuário quer ver
for(let i = 1; i <= termosDaSequencia; i++  ){
//Vai calcular o próximo termo somando os dois anteriores
console.log(`Os números da sua sequência Fibonacci é ${primeiroNumero} `)
    proximoNumero = primeiroNumero + segundoNumero //Só esse aqui soma
    primeiroNumero = segundoNumero 
    segundoNumero = proximoNumero 
}
*/

// ------------------------------------- EXERCISES04 ------------------------------------------ //
/*
*Defina uma senha fixa no código. Peça ao usuário que a digite e, usando um laço
*do...while, permita no máximo 3 tentativas. Exiba se ele acertou ou se esgotou as
*tentativas.
*/

/*
const senha = 'Gremio'.toLocaleLowerCase()
let tentativas = 0
let digiteSenha = ''


//Executa uma vez antes de verificar no que tem na condição
do{
   digiteSenha = prompt('Digite a senha, se errar 3 vezes o usuário será BLOQUEADO! ').toLowerCase()
   tentativas++;

//Verifica se errou a primeira tentativa
if (digiteSenha !== senha && tentativas === 1) {
    console.log('Senha ERRADA! Faltam 2 tentativas!')
    console.log('DICA é o MAIOR time AZUL do Rio Grande do Sul e do MUNDO!')

//Verifica se errou a segunda tentativa
}else if (digiteSenha !== senha && tentativas === 2) {
    console.log('Senha ERRADA! Falta 1 tentativa!')
    console.log('DICA é o time que GANHOU o último Gauchão!')
}
//Repete enquanto não atingir as 3 tentativas e senha estar errada
}while(tentativas < 3 && digiteSenha !== senha)

//Verifica se o usuário acerou ou se foi bloqueado    
if(digiteSenha === senha){
    console.log('Parabéns, você acertou!')
}else {
    console.log(` Usuário BLOQUEADO! `)
}
*/

// ------------------------------------- EXERCISES05 ------------------------------------------ //
/*
*Leia um número N e exiba todos os números primos entre 2 e N usando laços
*aninhados (for dentro de for). Exiba também a quantidade total de primos
*encontrados.
*/

/*
let n = Number(prompt('Digite um número: '))
let totalPrimos = 0

// Vai percorrer todos números de 2 até N para verificar se são primos
for(let i = 2; i <= n; i++){
    let ehPrimo = true

// Testa se o número é divisível por 2 e por ele mesmo
for(let j = 2; j < i; j++){
if(i % j === 0){
    ehPrimo = false
    }
}

//Se não teve nenhum divisor é primo - Exibe e contabiliza
if(ehPrimo === true){
    console.log(`${i} é primo!`)
    totalPrimos++
    }
}

//Mostra o total de primos encontrados 
console.log(`Total de primos encontrados: ${totalPrimos}`)
*/

// ------------------------------------- EXERCISES06 ------------------------------------------ //
// ESTRUTURA DO FOR ------------------- (let i = 0; i < ""; i++) -----------------------

/*
*Crie um array e leia via laço o nome e a nota de 5 alunos. Ao final, exiba: a média
*da turma, o nome do aluno com maior nota e o nome do aluno com menor nota.
*Não use funções prontas como Math.max().
*/

/*
//Variáveis
let notas = []
let nomes = []
let soma = 0
let mediaNotas = 0

//For para preencher as arrays via prompt
for (let i = 0 ; i < 5; i++){
    nomes[i] = prompt('Digite o nome de um Aluno: ')
    notas[i] = Number(prompt('Digite a nota do Aluno: '))
}

//Valores múltiplos das arrays
let maiorNota = notas[0]
let menorNota = notas[0]
let nomeMaiorNota = nomes[0]  
let nomeMenorNota = nomes[0]

for (let i = 0; i < 5; i++){
    soma = soma + notas[i]

    if(notas[i] > maiorNota){
    maiorNota = notas[i]
    nomeMaiorNota = nomes[i]
    }

//Menor nota com if sem usar o math.floor - dentro de uma estrutura for
    if(notas[i] < menorNota){
    menorNota = notas[i] 
    nomeMenorNota = nomes[i]  
    }
}

//Vai mostrar todos os resultados e os nomes dos alunos que tiveram a Maior/Menor nota
mediaNotas = soma / 5
   console.log(`A  média das notas é: ${mediaNotas} `)
   console.log(`Maior nota: ${maiorNota} - Aluno: ${nomeMaiorNota}`)
   console.log(`Menor nota: ${menorNota} - Aluno: ${nomeMenorNota}`)
*/

// ------------------------------------- EXERCISES07 ------------------------------------------ //
/*
*Simule um carrinho de compras: leia nomes e preços de produtos em um laço (WHILE)até
*o usuário digitar "sair". Armazene em arrays. Ao final, liste todos os itens, exiba o
*subtotal, aplique 10% de desconto se houver mais de 3 itens e mostre o total a
*pagar.
*/

/*
//arrays
let nomes = []
let precos = []
let total = 0
let subtotal = 0


let produto = prompt('Digite o nome do produto (ou "sair" para encerrar o seu carrinho de compras): ')

//Vai repetir até o usuário digitar "Sair"
 while(produto !== 'sair'){    
    let preco = (Number(prompt('Digite o preço R$: ')))

     nomes.push(produto)
     precos.push(preco)

    produto = prompt('Digite o nome do produto: ')

//Vai percorrer o array listando os  itens e somando o subtotal
}for (let i = 0; i < nomes.length; i++){ //.length retorna o tamanho da array
    console.log(`${nomes[i]} - R$ ${precos[i]}`)
    subtotal = subtotal + precos[i]

    
}
//Vai fazer a parte de calcular se o item recebe o desconte de 10% (3 itens)
if (nomes.length > 3){
    total = subtotal - (subtotal * 0.10)
    console.log('Desconto aplicado!')
}else{
    total = subtotal
}
    console.log(`Subtotal: R$ ${subtotal}`)
    console.log(`Total: R$ ${total}`)
/*

// ------------------------------------- EXERCISES08 ------------------------------------------ //
/*
Leia uma palavra, armazene seus caracteres em um array e, percorrendo-o de
trás para frente com um laço for, monte a palavra invertida. Exiba a palavra
original, a invertida e informe se ela é um palíndromo.
*/

/*
//Variáveis de entrada
let palavraInvertida = ''
let palavra = prompt('Digite uma palavra: ')

//Vai fazer a inversão da palavra
for (let i = palavra.length - 1; i >= 0; i--){
palavraInvertida = palavraInvertida + palavra[i]


}

//Vai verificar se a palavra invertida é igual á original - se sim é palíndromo
if(palavraInvertida === palavra){
    console.log('É um palíndromo')

//Se não , não é uma palavra palíndromo    
}else{
    console.log('Não é um palíndromo')
}

//Vai sair com o resultado da palavra Original e junto com a palavra Invertida
console.log(`Palavra original: ${palavra} `)
console.log(`Palavra invertida: ${palavraInvertida} `)
*/

// ------------------------------------- EXERCISES09 ------------------------------------------ //
/*
Sorteie um número entre 1 e 100 com Math.random(). Usando um laço do...while,
peça ao usuário para adivinhar; a cada tentativa, diga se o número é maior ou
menor. Registre as tentativas em um array e, ao acertar, exiba o histórico e quantas tentativas foram necessárias.
*/

/*
//Math.floor/Random  vão fazer o sorteio aleatório entre 1 e 100
let numeroSorteado = Math.floor(Math.random () * 100) +1
let palpite = 0
let tentativas = []

//Vai executar pelo menos uma vez , para que o usuário sempre tenta pelos menos um palpte
do {
    palpite = Number(prompt('Digite um número entre 1 e 100: '))
    tentativas.push(palpite)

//Vai dar a dica se o número digitado é Maior/Menor que o número sorteado
    if (palpite < numeroSorteado){
    console.log('O número é maior!')

    }if (palpite > numeroSorteado) {
    console.log('O número é menor')
    }


//WHILE É UMA CONDIÇÃO - NÃO ACEITA NADA. enquanto não acertar
} while (palpite !== numeroSorteado )

    //Vai mostrar o log do total das Tentativas/Palpites
    console.log(`Seus palpites foram: ${tentativas}`)
    console.log(`Total de tentativas: ${tentativas.length} `)
*/

// ------------------------------------- EXERCISES10 ------------------------------------------ //
/*
(MATRIZ = É UM ARRAY COM LINHAS/ COLUNAS) (LAÇOS ANINHADOS = SÃO UM FOR DENTRO DE OUTRO FOR)
*Crie uma matriz 3×4 (3 alunos, 4 notas cada). Leia os valores via laços aninhados.
*Calcule e exiba a média de cada aluno, a média geral da turma e qual aluno teve
*o melhor desempenho.
*/ 

/*
//Arrays vazias, que vão ser puxadas dentro do FOR
let alunos = ['Luan', 'Geromel', 'Kanemann'] 
let notas = [[], [], [] ]
let media = 0 
let soma = 0 
let somaMedias = 0
let mediaGeral = 0
let maiorMedia = 0
let MelhorAluno = ''

//Vai percorrer as 4 notas de cada aluno e calcular a média individual.
    for (let i = 0; i < 3; i++){
    //Reseta e soma a nota nova do aluno
        soma = 0
    for (let j = 0; j < 4; j++){
        notas[i][j] = Number(prompt(`Digite a ${j+1}ª nota do aluno ${alunos[i]}: `))
        soma = soma + notas[i][j]
    }

//.toFixed(2) - Ajuda a mostrar o resultado, caso seja um valor quebrado com duas cadas decimais (4.68)
    media = (soma / 4).toFixed(2)
    console.log(`Média final do ${alunos[i]} é ${media}\n`) // \n pula a linha

//Vai receber todas as médias dos alunos e vai verificar o melhor aluno 
    somaMedias = somaMedias + Number(media)
    if (media > maiorMedia){
    maiorMedia = media
    MelhorAluno = alunos[i]
}

}

//Vai calcular e exibir a média geral da turma. Junto com o Nome do melhor aluno
mediaGeral = somaMedias / 3
console.log(`Média geral da turma ${(mediaGeral).toFixed(2)}\n`)
console.log(`Melhor aluno: ${MelhorAluno}`)
  
*/