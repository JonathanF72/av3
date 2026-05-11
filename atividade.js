//               0           1           2            3        4          5          6          7
const produtos = ["conjunto de cadeiras", "tv 70 polegadas", "fone bluetooth", "JBL", "aspirador de pó", "Webcam 4k", "alexa", "cortador de grama"]
const valores = [550.00, 1850.00, 250.00, 880.00, 750.00, 680.00, 600.00, 420.00]
function mostrarEstoque(){
    let contador = 0
    while(contador < produtos.length){
        console.log(produtos[contador] + " - R$ " + valores[contador])
        contador = contador + 1
    }
    console.log("################################################")
}


function novoProduto(produto, valor){
    produtos.push(produto)
    valores.push(valor)
}

function deletarProduto(indice){
    produtos.splice(indice, 1)
    valores.splice(indice, 1)
}

mostrarEstoque()
novoProduto("escova eletrica", 130.00)
mostrarEstoque()
deletarProduto(1)
mostrarEstoque()