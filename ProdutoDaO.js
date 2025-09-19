const fs = require("fs");
const Produto = require("./Produto");

class ProdutoDAO {
  constructor() {
    this.arquivo = "produtos.json";
    if (!fs.existsSync(this.arquivo)) {
      fs.writeFileSync(this.arquivo, "[]");
    }
  }

  lerTodos() {
    const dados = fs.readFileSync(this.arquivo, "utf-8");
    return JSON.parse(dados).map(
      p => new Produto(p.id, p.nome, p.preco, p.quantidade)
    );
  }

  salvarTodos(produtos) {
    fs.writeFileSync(this.arquivo, JSON.stringify(produtos, null, 2));
  }
}

// Singleton (GoF) - só existe uma instância do DAO
const instancia = new ProdutoDAO();
module.exports = instancia;
