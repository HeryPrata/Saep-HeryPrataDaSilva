// IMPORTAÇÃO DO MODEL
const consultaModels = require("../models/consultaModels.js")


// EXPORTAR AS FUNÇÕES DO CONTROLLER
module.exports = {
    // CRUD
    // CREATE
    criar: async (req, res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const {data_consulta, valor, id_pet } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await consultaModels.criarconsulta(data_consulta, valor, id_pet)

            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/consultas")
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
            const listaConsultas = await consultaModels.listarconsulta()
            // renderiza a tela de lista, passando o que o model te mandou
            res.render('consultas/listar', { listaConsultas })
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
            await consultaModels.deletarconsulta(idDaUrl)

            // REDIRECIONA PARA LISTA DE USUARIOS
            res.redirect("/consultas")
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
            const consultaEditada = await consultaModels.buscarPorId(idDaUrl)

            //RENDERIZA A PAGINA DE EDITAR, PASSANDO AS INFORMACOES DO USUARIO
            res.render("consultas/editar", { consultaEditada })
        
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
            const { data_consulta, valor, id_pet } = req.body

            // PASSA AS INFORMAÇÕES PRO MODEL
            await consultaModels.atualizarconsulta(idDaUrl, data_consulta, valor, id_pet)

            // REDIRECIONA PARA LISTA DE USUARIOS
            res.redirect("/consultas")
       }
       
       catch(erro){
            console.log(erro)
            res.render("erro", {erro, mensagem: "erro ao editar o usuario"})        
       }
    }
}