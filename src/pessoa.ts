export class Pessoa {
  private _nome: string;
  private _endereco: string;
  private _telefone: string;
  private readonly _cpf: string;
  private _dataNascimento: Date;

  constructor(
    nome: string,
    endereco: string,
    telefone: string,
    cpf: string,
    dataNascimento: Date
  ) {
    this._nome = nome;
    this._endereco = endereco;
    this._telefone = telefone;
    this._cpf = cpf;
    this._dataNascimento = dataNascimento;
  }

  public get nome(): string {
    return this._nome;
  }

  public set nome(nome: string) {
    this._nome = nome;
  }

  public get endereco(): string {
    return this._endereco;
  }

  public set endereco(endereco: string) {
    this._endereco = endereco;
  }

  public get telefone(): string {
    return this._telefone;
  }

  public set telefone(telefone: string) {
    this._telefone = telefone;
  }

  public get cpf(): string {
    return this._cpf;
  }

  public get dataNascimento(): Date {
    return this._dataNascimento;
  }

  public set dataNascimento(dataNascimento: Date) {
    this._dataNascimento = dataNascimento;
  }

  public toString(): string {
    return `Nome: ${this.nome}
Endereço: ${this.endereco}
Telefone: ${this.telefone}
CPF: ${this.cpf}
Data de nascimento: ${this.dataNascimento.toLocaleDateString("pt-BR")}`;
  }
}