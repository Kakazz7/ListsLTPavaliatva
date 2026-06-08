class Forma {
    calcularArea(){

    }
}

class Circulo extends Forma {
    constructor(raio){
        super()
        this.raio = raio
    }

    calcularArea(){
        return Math.PI*this.raio**2
    }
}

class Retangulo extends Forma{
    constructor(base, altura){
    super()
    this.base = base
    this.altura = altura
    }

calcularArea(){
    return this.base*this.altura
}
}

class Triangulo extends Forma{
    constructor(base, altura){
        super()
        this.base = base
        this.altura = altura
    }
    calcularArea(){
        return(this.base*this.altura)/2
    }
}

let formasG = [new Circulo(9), new Retangulo(6,3), new Triangulo(4,1)]

for(let i = 0; i <= formasG.length; i++){
    console.log(formasG[i].calcularArea())
}