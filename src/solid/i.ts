/*
    O "I" significa "Interface Segregation"
    Isso quer dizer que devemos segregar ao máximo as interfaces/classes pai
    EX: Passaro {cor} SabeVoar {voar} Pombo extends Passaro implements SabeVoar {qualquercoisa} Galinha extends Passaro {botarOvo}

    Motivo: Economizar código
*/

import { Passaro, SabeVoar } from "./l";


class Predador {
    atacar(){
        console.log("Você atacou")
    }
}

class Aguia extends Passaro implements SabeVoar{
    predadorFn = new Predador()//Observe que é necessário fazer isso para contornar a limitação de extender apenas 1 classe
    razante(){
        console.log("Você efetuou um razante")
    }
    voar(): void {
        
    }
    atacar(){
        this.predadorFn.atacar()
    }
}

class Lobo extends Predador {
    huivar(){
        console.log("Auuuuuu")
    }
}