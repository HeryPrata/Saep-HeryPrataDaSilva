// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO USUÁRIO
const consultaControllers = require("../controllers/consultaControllers.js")


// CRUD
// MOSTRA A PÁGINA DE CRIAR USUÁRIO
router.get("/cadastrar", (req,res) => {
    res.render("consultas/cadastrar");
})

// MANDAR AS INFORMACOES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", consultaControllers.criar)

// MOSTRA A PÁGINA DE EDITAR USUÁRIO
router.get("/editar/:id", consultaControllers.renderizarEditar)

router.post("/editar/:id", consultaControllers.editar)

// MOSTRA A PÁGINA DE LISTAR USUÁRIOS
router.get("/listar", consultaControllers.listar)

router.get("/", consultaControllers.listar)

//ROTA DE DELETAR UM pet
router.post("/deletar/:id", consultaControllers.deletar)
// EXPORTAR O ROUTER
module.exports = router