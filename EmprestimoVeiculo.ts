import {Emprestimo} from "./Emprestimo";
import {EmprestimoComJurosProgressivo} from "./EmprestimoComJurosProgressivo";

export class EmprestimoVeiculo extends Emprestimo {
    private tipo: string;

    constructor(p: number, n: number, j: number, tipo: string) {
        super(p, n, j);
        this.tipo = tipo;

        if(this.tipo === "usado"){
            this.j += 1;
        }
    }

    public getTipo(): string {
        return this.tipo;
    }

    public proximaParcela(): number {
        let pp = super.proximaParcela();
        if (this.n > 60) {
            pp = pp + (pp * 0.02);
        }
        return pp;
    }
}

const teste = new EmprestimoVeiculo(1000,70,10,'usado');
console.log(teste.getTipo());


for(let i = 1; i <= 70; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")