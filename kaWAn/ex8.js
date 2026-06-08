class Funcionario{
    constructor(nome, salario, cargo){
        this.nome = nome
        this.salario = salario
        this.cargo = cargo
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, bonus){
        super(nome, salario, bonus)
            this.equipe = []
            this.bonus = bonus
        
    }
    adicionarMembro(funcionario){
        this.equipe.push(funcionario)
    }
    calcSalarioTotal(){
        return this.salario = this.bonus
    }
}

const func1 =new Funcionario("PabloVittar", "2200 Cesta Basica", "Servente")
const gerente1 = new Gerente("Marcao", 24, 900)

console.log(funcionario1)
console.log(gerente1.calcSalarioTotal())
gerente1.adicionarMembro("valdisnei")
console.log(gerente1.equipe)