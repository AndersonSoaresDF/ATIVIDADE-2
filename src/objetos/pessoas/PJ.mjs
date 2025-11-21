import Pessoa from "./Pessoa.mjs";
import IE from "./IE.mjs";

export default class PJ extends Pessoa {
  #cnpj;
  #ie;
  #dataRegistro; // ATIVIDADE 2 - NOVO CAMPO - Data de Registro 

  constructor(id = null, nome = "", cnpj = "", dataRegistro = "") {
    super(id, nome); // chama o construtor de Pessoa
    this.#cnpj = cnpj;
    this.#dataRegistro = dataRegistro; // inicializa a data de registro
  }

  setCNPJ(cnpj) {
    if (cnpj && cnpj.length >= 14) {
      this.#cnpj = cnpj;
      return true;
    }
    return false;
  }

  getCNPJ() {
    return this.#cnpj;
  }

  // ATIVIDADE 2 - DATA DE REGISTRO 
  setDataRegistro(data) {
    if (data) {
      this.#dataRegistro = data;
      return true;
    }
    return false;
  }

  getDataRegistro() {
    return this.#dataRegistro;
  }

  setIE(ie) {
    if (ie instanceof IE) {
      this.#ie = ie;
      ie.setPJ(this);
      return true;
    }
    return false;
  }

  getIE() {
    return this.#ie;
  }
}
