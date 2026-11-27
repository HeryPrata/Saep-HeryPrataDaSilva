// IMPORTAÇÃO DO MODEL
const petModels = require("../models/petModels.js")


// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CRUD
    // CREATE
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, tipo, raca, id_usuario } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.criarpet(nome,tipo, raca, id_usuario)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/pets")
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o usuário"} )
        }
    },
    // READ
    listar: async (req,res) => {
        try{
            // executa o model
            const listaPets = await petModels.listarpet()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('pets/listar', { listaPets })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", { erro, mensagem: "Erro ao listar os usuários"})
        }
    },
    // DELETE
    deletar: async (req, res) => {
        try {
            // PEGAR O ID, VINDO DA URL, ATRAVES DOS PARAMETROS
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PRA ELE FAZER O SERVICO
            await petModels.deletarpet(idDaUrl)

            // REDIRECIONA PARA LISTA DE USUARIOS
            res.redirect("/pets")
        }

        catch (erro) {
            console.log(erro);
            res.render("erro", {erro, mensagem: "Erro ao deletar o usuario"})
        }
    },

    //EDITAR
    renderizarEditar: async(req,res) => {
        try{

            const idDaUrl = req.params.id

            //CHAMA O MODEL, PARA COLETAR AS INFORMACOES DO USUARIO
            const petEditado = await petModels.buscarPorId(idDaUrl)

            //RENDERIZA A PAGINA DE EDITAR, PASSANDO AS INFORMACOES DO USUARIO
            res.render("pets/editar", { petEditado })
        
        }

        catch(erro){
            console.log(erro);
            res.render("erro", {erro, mensagem: "Erro ao deletar o usuario"})
        }
    },

    editar: async (req, res) =>{
       try{
            const idDaUrl = req.params.id

            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome, tipo, raca, id_usuario } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await petModels.atualizarpet(idDaUrl, nome, tipo, raca, id_usuario)

            // REDIRECIONA PARA LISTA DE USUARIOS
            res.redirect("/pets")
       }
       
       catch(erro){
            console.log(erro)
            res.render("erro", {erro, mensagem: "erro ao editar o usuario"})        
       }
    }
}