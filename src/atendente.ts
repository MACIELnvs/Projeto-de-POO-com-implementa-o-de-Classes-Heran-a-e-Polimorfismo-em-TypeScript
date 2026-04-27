import { Funcionario } from "./funcionario";

export class Atendente extends Funcionario {
  private _tipo: string;

  constructor(
    nome: string,
    endereco: string,
    telefone: string,
    cpf: string,
    dataNascimento: Date,
    salario: number,
    agencia: string,
    tipo: string
  ) {
    super(nome, endereco, telefone, cpf, dataNascimento, salario, agencia);
    this._tipo = tipo;
  }

  public get tipo(): string {
    return this._tipo;
  }

  public set tipo(tipo: string) {
    this._tipo = tipo;
  }

  public override bonificacao(percentual?: number): number {
    if (percentual !== undefined) {
      return super.bonificacao(percentual);
    }

    if (this.tipo === "caixa") {
      return super.bonificacao(7);
    }

    if (this.tipo === "pessoal") {
      return super.bonificacao(10);
    }

    return 0;
  }

  public override toString(): string {
    return `Atendente
Tipo: ${this.tipo}
${super.toString()}`;
  }
}