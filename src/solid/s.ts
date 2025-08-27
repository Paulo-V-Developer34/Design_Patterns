/*
    O "S" significa "Single Responsability"
    Ou seja, casa objeto precisa ser responsável por apenas um tipo de tarefa.
    Ex: Usuario {login, logout, info, etc}

    Motivo: evitar código mal estruturado e possíveis conflitos dentro da classe
*/
export type UsuarioT = {
    nome:string
}

export class Usuario {
    public nome:string
    constructor(nome: string){
        this.nome = nome
    }
    public login(senha:string){
        console.log(`Login feito com a senha ${senha}`)
    }
    public logout(){
        console.log("logout feito")
    }
}

export class Mensagens {
    private usuario: UsuarioT
    constructor(usuario: UsuarioT){
        this.usuario = usuario
    }
    public enviarMsg(msg: string){
        console.log(`Mensagem: ${msg}`)
    }
    public deletarMsg(msgId: string){
        console.log(`Mensagem com ID: ${msgId} foi deletada`)
    }
}

const paulo = new Usuario("Paulo")
const mensagem = new Mensagens(paulo)

paulo.login("dfoaidfj")
mensagem.enviarMsg("Bom dia")
mensagem.deletarMsg("dfje")