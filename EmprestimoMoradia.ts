import {Emprestimo} from "./Emprestimo";
import {EmprestimoComJurosProgressivo} from "./EmprestimoComJurosProgressivo";

export class EmprestimoMoradia extends Emprestimo {
    private temSeguroMoradia: boolean;

    constructor(p: number, n: number, j: number, temSeguroMoradia: boolean) {
        super(p, n, j);
        this.temSeguroMoradia = temSeguroMoradia;

        if (this.n > 120) {
            this.j = this.j * 0.85
        }
    }

    public get temSeguro(): boolean {
        return this.temSeguroMoradia;
    }

    public proximaParcela(): number {
        let pp = super.proximaParcela();
        if (this.temSeguroMoradia) {
            pp += 10;
        }
        return pp;
    }
}

const teste = new EmprestimoMoradia(1000,5,10,true);
console.log(teste.temSeguro);


for(let i = 1; i <= 5; i++){
    console.log(`Parcela: ${i}, valor: ${teste.proximaParcela()}`);
}

console.log("----------- Final -------------")