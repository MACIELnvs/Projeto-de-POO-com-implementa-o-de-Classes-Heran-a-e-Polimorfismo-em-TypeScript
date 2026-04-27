import { Pessoa } from "./pessoa";

export class Cliente extends Pessoa {
  private _idConta: number;
  private _limiteCredito: number;

  constructor(
    nome: string,
    endereco: string,
    telefone: string,
    cpf: string,
    dataNascimento: Date,
    idConta: number,
    limiteCredito: number
  ) {
    super(nome, endereco, telefone, cpf, dataNascimento);
    this._idConta = idConta;
    this._limiteCredito = limiteCredito;
  }

  public get idConta(): number {
    return this._idConta;
  }

  public set idConta(idConta: number) {
    this._idConta = idConta;
  }

  public get limiteCredito(): number {
    return this._limiteCredito;
  }

  public set limiteCredito(limiteCredito: number) {
    this._limiteCredito = limiteCredito;
  }

  public override toString(): string {
    return `Cliente:
${super.toString()}
Conta: ${this.idConta}
Limite de Crédito: R$ ${this.limiteCredito.toFixed(2)}`;
  }
}