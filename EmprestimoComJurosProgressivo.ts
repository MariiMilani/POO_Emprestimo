import {Emprestimo} from "./Emprestimo";
import {EmprestimoEducacional} from "./EmprestimoEducacional";

export class EmprestimoComJurosProgressivo extends Emprestimo {
    private acrescimoJuros: number;

    constructor(saldo: number, parcelas: number, juros: number, acrescimoJuros: number ) {
        super(saldo, parcelas, juros);
        this.acrescimoJuros = acrescimoJuros;
    }

    public getAcrescimoJuros(): number {
        return this.acrescimoJuros;
    }

    public proximaParcela(): number {
        this.j += this.acrescimoJuros;

        return super.proximaParcela();
    }
}

const teste = new EmprestimoComJurosProgressivo(1000,5,10,5);
console.log(teste.getAcrescimoJuros());


for(let i = 1; i <= 5; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")