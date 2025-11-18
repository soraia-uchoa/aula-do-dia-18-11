import { writeFile } from "fs/promises"

async function escrverArquivo() {
    //opcao1
    await writeFile("./public/test.txt", "Testando 123")
   
    //opcao2
    const lista = ["jonh", "wick", "Maria"]
    const listaTxt = lista.join(", ")
    await writeFile("./public/lista.txt" ,listaTxt)

//opcao3
const lista2 = ["jonh", "wick", "maria"]
const listaTxt2 = lista2.join("\n")
await writeFile("./public/lista2.txt", listaTxt2)

    
    console.log("Arquivo criado!")

}

escrverArquivo()
