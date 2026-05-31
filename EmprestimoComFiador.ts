import {Emprestimo} from "./Emprestimo";
import {EmprestimoComJurosProgressivo} from "./EmprestimoComJurosProgressivo";

export class EmprestimoComFiador extends Emprestimo {
    private temFiador: boolean;

    constructor(p: number, n: number, j: number, temFiador: boolean) {
        super(p, n, j);
        this.temFiador = temFiador;

        if (temFiador) {
            this.j = this.j * 0.8;
        } else {
            this.j = this.j * 1.05;
        }
    }

    public get verificarFiador(): boolean {
        return this.temFiador;
    }

    public proximaParcela(): number {
        return super.proximaParcela();
    }
}

const teste = new EmprestimoComFiador(1000,5,10,true);
console.log(teste.verificarFiador);


for(let i = 1; i <= 5; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")