/*
    O "L" significa "Liskov Substitution"
    Isso quer dizer que toda classe filho precisa conseguir fazer o que a classe pai faz
    EX: Passaro {cor} SabeVoar {voar} Pombo extends Passaro implements SabeVoar {qualquercoisa} Galinha extends Passaro {botarOvo}

    Motivo: Evitar que classes façam o que não deveriam fazer
*/

// está incorreto pois galinha não sabe voar
// class Passaro {
//     public cor: string
//     constructor(cor: string){
//         this.cor=cor
//     }
//     public voar(){
//         console.log("Você voou")
//     }
// }

// class Pombo extends Passaro {
//     qualquerCoisa(){
//         console.log("klasjdflko")
//     }
// }

// class Galinha extends Passaro {
//     botarOvo(){
//         console.log("Ovo")
//     }
// }

export class Passaro {
    public cor: string
    constructor(cor: string){
        this.cor=cor
    }
}

export interface SabeVoar{
    voar(): void
}

class Pombo extends Passaro implements SabeVoar {
    public qualquerCoisa(){
        console.log("klasjdflko")
    }
    public voar(){
        console.log("Você voou")
    }
}

class Galinha extends Passaro {
    public botarOvo(){
        console.log("Ovo")
    }
}
