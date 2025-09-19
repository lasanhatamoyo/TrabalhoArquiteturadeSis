const ProdutoController = require("./ProdutoController");

// Pega os argumentos do terminal
const args = process.argv.slice(2); 
// Ex: ["criar", "Teclado", "150", "20"]

const comando = args[0];

switch (comando) {
  case "criar":
    const nome = args[1];
    const preco = parseFloat(args[2]);
    const quantidade = parseInt(args[3]);
    ProdutoController.criar(nome, preco, quantidade);
    break;

  case "listar":
    ProdutoController.listar();
    break;

  case "atualizar":
    const idUpdate = parseInt(args[1]);
    const novoPreco = parseFloat(args[2]);
    const novaQtd = parseInt(args[3]);
    ProdutoController.atualizar(idUpdate, { preco: novoPreco, quantidade: novaQtd });
    break;

  case "excluir":
    const idDelete = parseInt(args[1]);
    ProdutoController.excluir(idDelete);
    break;

  default:
    console.log(`
  Comandos disponíveis:
  node index.js criar <nome> <preco> <quantidade>
  node index.js listar
  node index.js atualizar <id> <novoPreco> <novaQuantidade>
  node index.js excluir <id>
    `);
    break;
}
