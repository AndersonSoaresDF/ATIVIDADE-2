import Pessoa from "./Pessoa.mjs"; 
import Titulo from "./Titulo.mjs";

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #dataNascimento; // ATIVIDADE 2 - data de nascimento

  constructor(id = null, nome = "", cpf = "", dataNascimento = "") {   // ATIVIDADE 2 - constructor
    super(id, nome); // chama o construtor de Pessoa
    this.#cpf = cpf;
    this.#dataNascimento = dataNascimento; // inicializa a data
  }

  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }

  getCPF() {
    return this.#cpf;
  }

  // DATA DE NASCIMENTO (NOVO)
  setDataNascimento(data) {
    if (data) {
      this.#dataNascimento = data;
      return true;
    }
    return false;
  }

  getDataNascimento() {
    return this.#dataNascimento;
  }

  setTitulo(titulo) {
    if (titulo instanceof Titulo) {
      this.#titulo = titulo;
      titulo.setPF(this);
      return true;
    }
    return false;
  }

  getTitulo() {
    return this.#titulo;
  }
}
