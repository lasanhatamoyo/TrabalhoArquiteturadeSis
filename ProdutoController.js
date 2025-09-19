const Produto = require("./Produto");
const ProdutoDAO = require("./ProdutoDaO");

class ProdutoController {
  criar(nome, preco, quantidade) {
    const produtos = ProdutoDAO.lerTodos();
    const novo = new Produto(produtos.length + 1, nome, preco, quantidade);
    produtos.push(novo);
    ProdutoDAO.salvarTodos(produtos);
    console.log("✅ Produto criado:", novo.toString());
  }

  listar() {
    const produtos = ProdutoDAO.lerTodos();
    console.log(" Produtos cadastrados:");
    produtos.forEach(p => console.log(p.toString()));
  }

  atualizar(id, novosDados) {
    const produtos = ProdutoDAO.lerTodos();
    const produto = produtos.find(p => p.id === id);
    if (produto) {
      Object.assign(produto, novosDados);
      ProdutoDAO.salvarTodos(produtos);
      console.log("✏️ Produto atualizado:", produto.toString());
    } else {
      console.log("⚠️ Produto não encontrado!");
    }
  }

  excluir(id) {
    let produtos = ProdutoDAO.lerTodos();
    const index = produtos.findIndex(p => p.id === id);
    if (index !== -1) {
      const removido = produtos.splice(index, 1);
      ProdutoDAO.salvarTodos(produtos);
      console.log("🗑️ Produto removido:", removido[0].toString());
    } else {
      console.log("⚠️ Produto não encontrado!");
    }
  }
}

module.exports = new ProdutoController();
