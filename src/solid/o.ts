/*
    O "O" significa "Open-Closed"
    Isso quer dizer que as classes devem ser abertas para extensão mas fechada para modificação
    Ex: Usuario {login, logout, info} Aluno extend Usuario {RA, turma}

    Motivo: Evitar que a classe pare de funcionar ao inserir novas variações
*/
import { Usuario } from "./s"
// ambos estão sendo criados no s.ts
// type UsuarioT = {
//     nome:string
// }

// class Usuario {
//     public nome:string
//     constructor(nome: string){
//         this.nome = nome
//     }
//     public login(senha:string){
//         console.log(`Login feito com a senha ${senha}`)
//     }
//     public logout(){
//         console.log("logout feito")
//     }
// }

class Aluno extends Usuario {
    public ra: string
    public turma: string
    constructor(ra: string, turma: string, nome: string){
        super(nome)
        this.ra = ra
        this.turma = turma
    }
    public mudarTurma(turma: string){
        console.log(`Mudando da turma ${this.turma} para a turma ${turma}`)
        this.turma = turma
    }
}

const victor = new Aluno("dlkff","SI","Victor")
victor.login("senha")
victor.mudarTurma("ADS")