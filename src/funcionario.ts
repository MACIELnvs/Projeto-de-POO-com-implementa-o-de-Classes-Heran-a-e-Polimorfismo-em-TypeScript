import { Pessoa } from "./pessoa";

export class Funcionario extends Pessoa {
  private static _qtFuncionarios: number = 0;

  protected _matricula: string;
  protected _salario: number;
  protected _agencia: string;

  constructor(
    nome: string,
    endereco: string,
    telefone: string,
    cpf: string,
    dataNascimento: Date,
    salario: number,
    agencia: string
  ) {
    super(nome, endereco, telefone, cpf, dataNascimento);

    Funcionario._qtFuncionarios++;
    this._matricula = Funcionario._qtFuncionarios.toString().padStart(4, "0");

    this._salario = salario;
    this._agencia = agencia;
  }

  public static get qtFuncionarios(): number {
    return Funcionario._qtFuncionarios;
  }

  public get matricula(): string {
    return this._matricula;
  }

  public get salario(): number {
    return this._salario;
  }

  public set salario(salario: number) {
    this._salario = salario;
  }

  public get agencia(): string {
    return this._agencia;
  }

  public set agencia(agencia: string) {
    this._agencia = agencia;
  }

  public bonificacao(percentual: number): number {
    return this.salario * percentual / 100;
  }

  public override toString(): string {
    return `${super.toString()}
Matrícula: ${this.matricula}
Salário: R$ ${this.salario.toFixed(2)}
Agência: ${this.agencia}`;
  }
}