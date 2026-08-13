import { Sistema } from "./Sistema";

const sistema = new Sistema();

console.log("===== CADASTRO DE USUÁRIO =====");

const mensagem = sistema.adicionarUsuario("Rodrigo");

console.log(`Retorno: ${mensagem}`);


console.log("\n===== RELATÓRIO DE USUÁRIOS =====");

const relatorioUsuarios = sistema.gerarRelatorioUsuarios();

console.log(
    `Relatório gerado com ${relatorioUsuarios.length} bytes.`
);


console.log("\n===== RELATÓRIO DE VENDAS =====");

const relatorioVendas = sistema.gerarRelatorioVendas();

console.log(
    `Relatório gerado com ${relatorioVendas.length} bytes.`
);


console.log("\n===== RELATÓRIO FINANCEIRO =====");

const relatorioFinanceiro = sistema.gerarRelatorioFinanceiro();

console.log(
    `Relatório gerado com ${relatorioFinanceiro.length} bytes.`
);