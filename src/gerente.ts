import { Funcionario } from "./funcionario";

export class Gerente extends Funcionario {
  private _nivel: string;

  constructor(
    nome: string,
    endereco: string,
    telefone: string,
    cpf: string,
    dataNascimento: Date,
    salario: number,
    agencia: string,
    nivel: string
  ) {
    super(nome, endereco, telefone, cpf, dataNascimento, salario, agencia);
    this._nivel = nivel;
  }

  public get nivel(): string {
    return this._nivel;
  }

  public set nivel(nivel: string) {
    this._nivel = nivel;
  }

  public override bonificacao(percentual?: number): number {
    if (percentual !== undefined) {
      return super.bonificacao(percentual);
    }

    if (this.nivel === "conta") {
      return super.bonificacao(15);
    }

    if (this.nivel === "agência") {
      return super.bonificacao(20);
    }

    if (this.nivel === "regional") {
      return super.bonificacao(25);
    }

    return 0;
  }

  public override toString(): string {
    return `Gerente
Nível: ${this.nivel}
${super.toString()}`;
  }
}