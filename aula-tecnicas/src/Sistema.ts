

  

export class Sistema {

    adicionarUsuario(nome: string): string {

        console.log(`Usuário ${nome} inserido no sistema.`);

        this.enviarEmail(
            "admin@sistema.com",
            `Usuário ${nome} foi inserido com sucesso.`
        );

        return `Usuário ${nome} cadastrado com sucesso.`;
    }

    gerarRelatorioUsuarios(): string {

        console.log("Gerando relatório de usuários...");

        const relatorio = `
            RELATÓRIO DE USUÁRIOS
            ---------------------
            João
            Maria
            Carlos
        `;

        

        this.enviarEmail(
            "admin@sistema.com",
            "Relatório de usuários gerado com sucesso."
        );

        return relatorio;
    }

    gerarRelatorioVendas(): string {

        console.log("Gerando relatório de vendas...");

        const relatorio = `
            RELATÓRIO DE VENDAS
            -------------------
            Venda 001 - R$ 100,00
            Venda 002 - R$ 250,00
            Venda 003 - R$ 500,00
        `;

        

        this.enviarEmail(
            "admin@sistema.com",
            "Relatório de vendas gerado com sucesso."
        );

        return relatorio;
    }

    gerarRelatorioFinanceiro(): string {

        console.log("Gerando relatório financeiro...");

        const relatorio = `
            RELATÓRIO FINANCEIRO
            --------------------
            Receitas: R$ 10.000,00
            Despesas: R$ 5.000,00
            Saldo: R$ 5.000,00
        `;

        

        this.enviarEmail(
            "admin@sistema.com",
            "Relatório financeiro gerado com sucesso."
        );

        return relatorio;
    }

    private enviarEmail(destinatario: string, mensagem: string): void {

        console.log("=================================");
        console.log("ENVIANDO E-MAIL");
        console.log(`Para: ${destinatario}`);
        console.log(`Mensagem: ${mensagem}`);
        console.log("E-mail enviado com sucesso!");
        console.log("=================================");
    }
}

const sistema = new Sistema();

console.log(
    sistema.adicionarUsuario("Rodrigo")
);

const relatorioUsuarios = sistema.gerarRelatorioUsuarios();

console.log(
    `Relatório de usuários possui ${relatorioUsuarios.length} bytes.`
);

const relatorioVendas = sistema.gerarRelatorioVendas();

console.log(
    `Relatório de vendas possui ${relatorioVendas.length} bytes.`
);

const relatorioFinanceiro = sistema.gerarRelatorioFinanceiro();

console.log(
    `Relatório financeiro possui ${relatorioFinanceiro.length} bytes.`
);
