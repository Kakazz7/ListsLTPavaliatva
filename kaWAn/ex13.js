class Endereco {
    constructor(rua, cidade, cep) {
        this.rua = rua;
        this.cidade = cidade;
        this.cep = cep;
    }
}

class Contato {
    constructor(telefone, email) {
        this.telefone = telefone;
        this.email = email;
    }
}

class PerfilUsuario {
    constructor(nome, endereco, contato) {
        this.nome = nome;
        this.endereco = endereco;
        this.contato = contato;
    }

    exibirPerfil() {
        console.log(`
Dados do usuário:
Nome: ${this.nome}

Endereço:
Rua: ${this.endereco.rua}
Cidade: ${this.endereco.cidade}
CEP: ${this.endereco.cep}

Contato:
Telefone: ${this.contato.telefone}
Email: ${this.contato.email}
        `);
    }
}

let perfil1 = new PerfilUsuario(
    "Cleber",
    new Endereco("Rua Guloso123", "MIapolites", "6709-0670"),
    new Contato("(67) 8982367-00", "creblindograu@gmail.com")
);

perfil1.exibirPerfil();