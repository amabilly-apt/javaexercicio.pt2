//4. Um técnico em automação solicitou que você criasse um algoritmo que some
//números pares sucessivos, começando em 2, até que a soma ultrapasse 100. O
//programa deve garantir que pelo menos uma soma seja executada, por isso utilize o
//laço do...while. Ao final, mostre o resultado da soma.
// soma += 2 --> significa o comando reduzido soma = soma +2





function principal(){ //valor que nao muda:const
    let contador = 0, soma = 0

    do{
        soma += contador

        contador += 2

    }while(contador <= 100)

        console.log(`A soma acumulada de ${contador} é: ${soma}`)
}
principal()