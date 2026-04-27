import { Funcionario } from "./funcionario";
import { Gerente } from "./gerente";
import { Atendente } from "./atendente";
import { Cliente } from "./cliente";

const vetFuncionarios: Array<Funcionario> = [
  new Gerente(
    "Carlos",
    "Av. 1, 100",
    "99999-1001",
    "100.100.100-10",
    new Date("1978-05-10"),
    8000,
    "001",
    "regional"
  ),

  new Atendente(
    "Diana",
    "Rua 2, 50",
    "99999-2002",
    "200.200.200-20",
    new Date("1995-08-20"),
    2800,
    "001",
    "caixa"
  ),

  new Gerente(
    "Eduardo",
    "Trav. 3, 30",
    "99999-3003",
    "300.300.300-30",
    new Date("1982-11-03"),
    9500,
    "002",
    "agência"
  ),

  new Atendente(
    "Fernanda",
    "Bl. 4, 200",
    "99999-4004",
    "400.400.400-40",
    new Date("1998-02-14"),
    2500,
    "002",
    "pessoal"
  ),

  new Gerente(
    "Gabriel",
    "Conj. 5, 10",
    "99999-5005",
    "500.500.500-50",
    new Date("1975-09-28"),
    11000,
    "003",
    "conta"
  ),

  new Atendente(
    "Helena",
    "Res. 6, 5",
    "99999-6006",
    "600.600.600-60",
    new Date("2000-06-07"),
    2600,
    "003",
    "caixa"
  ),

  new Gerente(
    "Ivan",
    "Pq. 7, 77",
    "99999-7007",
    "700.700.700-70",
    new Date("1980-12-01"),
    10200,
    "004",
    "regional"
  ),

  new Atendente(
    "Julia",
    "Qd. 8, 8",
    "99999-8008",
    "800.800.800-80",
    new Date("1997-04-19"),
    2700,
    "004",
    "pessoal"
  )
];

console.log("=== Lista de Funcionários ===");

vetFuncionarios.forEach((funcionario) => {
  console.log(funcionario.toString());
  console.log("-----------------------------");
});

console.log("\n=== Bonificação automática sem percentual ===");

vetFuncionarios.forEach((funcionario) => {
  if (funcionario instanceof Gerente) {
    console.log(
      `Gerente - ${funcionario.nivel} - Bonificação: R$ ${funcionario
        .bonificacao()
        .toFixed(2)}`
    );
  } else if (funcionario instanceof Atendente) {
    console.log(
      `Atendente - ${funcionario.tipo} - Bonificação: R$ ${funcionario
        .bonificacao()
        .toFixed(2)}`
    );
  }
});

console.log("\n=== Bonificação com percentual informado ===");

vetFuncionarios.forEach((funcionario) => {
  if (funcionario instanceof Gerente) {
    console.log(
      `Gerente - Bonificação 20%: R$ ${funcionario
        .bonificacao(20)
        .toFixed(2)}`
    );
  } else if (funcionario instanceof Atendente) {
    if (funcionario.tipo === "pessoal") {
      console.log(
        `Atendente Pessoal - Bonificação 20%: R$ ${funcionario
          .bonificacao(20)
          .toFixed(2)}`
      );
    } else {
      console.log(
        `Atendente Caixa - Bonificação 15%: R$ ${funcionario
          .bonificacao(15)
          .toFixed(2)}`
      );
    }
  }
});

console.log("\n=== Total de funcionários criados ===");
console.log(`Total: ${Funcionario.qtFuncionarios}`);

console.log("\n=== Teste da classe Cliente ===");

const cliente = new Cliente(
  "Marcos",
  "Av. 9, 900",
  "99999-9009",
  "900.900.900-90",
  new Date("1988-01-30"),
  12345,
  3500
);

console.log(cliente.toString());

// Esta linha deve ficar comentada.
// Se descomentar, o TypeScript vai gerar erro,
// pois Cliente não é Funcionario.

// vetFuncionarios.push(cliente);