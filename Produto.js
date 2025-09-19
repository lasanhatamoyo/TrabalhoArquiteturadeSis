// Classe Produto - Information Expert (GRASP) Low Coupling
class Produto {
  constructor(id, nome, preco, quantidade) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.quantidade = quantidade;
  }

  toString() {
    return `${this.id} - ${this.nome} | R$${this.preco} | Qtd: ${this.quantidade}`;
  }
}

module.exports = Produto;
