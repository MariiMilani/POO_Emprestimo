import {Emprestimo} from "./Emprestimo";
import {EmprestimoComDesconto} from "./EmprestimoComDesconto";

export class EmprestimoEducacional extends Emprestimo {
    private periodoIsencao: number;

    constructor(saldo: number, parcelas: number, juros: number, periodoIsencao: number) {
        super(saldo, parcelas, juros);
        this.periodoIsencao = periodoIsencao;
    }

    public getPeriodoIsencao(): number {
        return this.periodoIsencao;
    }

    public parcelaAtual(): number {
        return this.corrente;
    }

    public proximaParcela(): number {
        let result: number = 0;

        if (this.corrente < this.periodoIsencao) {
            result = this.p;
            this.corrente++;
            return result;
        }
        result = super.proximaParcela();

        return result;
    }
}

const teste = new EmprestimoEducacional(1000,5,10,3);
console.log(teste.getPeriodoIsencao());


for(let i = 1; i <= 5; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")