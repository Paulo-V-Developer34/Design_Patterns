/*
    O "D" significa "Dependency Inversion"
    Isso quer dizer que módulos de alto nível não devem depender de módulos de baixo nível
    EX: Mensagens {conexao, mensagem}, conexao não deve depender de uma lib ou ORM/ODM, mas de uma interface conexao

    Motivo: Evitar problema ao modificar código ou dependência
*/

import { Mensagens, UsuarioT } from "./s";

class ORM {
    conn(url:string, password: string){
        console.log("Enviado")
    }
}

class DBDriver {
    public conn(url:string){
        console.log("Enviado")
    }
}

class Conexao {
    url: string
    libParaConectar: DBDriver
    constructor(url: string){
        this.url = url
        this.libParaConectar = new DBDriver()
        this.conectar()
    }
    conectar(){
        this.libParaConectar.conn(this.url)
    }
}

class FormSubmit {
    conexao: Conexao
    constructor(url: string){
        this.conexao = new Conexao(url)
    }
    public enviarForm(msg: string): void {
        console.log(`Mensagem ${msg} enviada para o destino do url ${this.conexao.url}`)
    }
}
