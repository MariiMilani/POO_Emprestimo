import {Emprestimo} from "./Emprestimo";

export class EmprestimoComDesconto extends Emprestimo {
    private desconto: number;

    constructor(s: number, n: number, j: number, d: number) {
        super(s, n, j);
        this.desconto = d;
    }

    public getPercentualDesconto(): number {
        return this.desconto;
    }

    public parcelaAtual(): number {
        return this.corrente;
    }

    public proximaParcela(): number {
        let pp = super.proximaParcela();

        if (this.corrente == this.n + 1) {
            pp = pp - (pp * (this.desconto / 100));
        }

        return pp;
    }
}

const teste = new EmprestimoComDesconto(1000,3,10,10);
teste.getPercentualDesconto();


for(let i = teste.parcelaAtual(); i <= 3; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")

//3º parcela -- calcula o juros, vai pra 1.210. Depois calcula desconto (121).