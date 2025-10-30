//3. Como parte de um sistema de análise numérica, você precisa desenvolver um
//programa que liste os números de 1 a 20, informando se cada um é par ou ímpar.
//Utilize o laço while e a estrutura condicional if / else para realizar a verificação.
//numero % 2 === 0 --> entao o numero é par
//numero % 2 === 1 --> entao o numero é impar
//integer ou inteiro; tipo vazio ou void

function verParImpar(contador){

    if(contador % 2 === 0){
        console.log(`O numero ${contador} é par`)
    }else if(contador % 2 === 1){
        console.log(`O numero ${contador} é impar`)// return: voltar para um valor e guarda 
    }
}

function principal(){
let contador = 1 //marcar a bolinha

while(contador <= 20){
    verParImpar(contador)

    contador ++
}
}

principal()