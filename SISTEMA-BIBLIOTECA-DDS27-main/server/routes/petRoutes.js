// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO USUÁRIO
const petControllers = require("../controllers/petControllers.js")


// CRUD
// MOSTRA A PÁGINA DE CRIAR USUÁRIO
router.get("/cadastrar", (req,res) => {
    res.render("pets/cadastrar");
})

// MANDAR AS INFORMACOES DE CADASTRO PARA O CONTROLLER
router.post("/cadastrar", petControllers.criar)

// MOSTRA A PÁGINA DE EDITAR USUÁRIO
router.get("/editar/:id", petControllers.renderizarEditar)

router.post("/editar/:id", petControllers.editar)

// MOSTRA A PÁGINA DE LISTAR USUÁRIOS
router.get("/listar", petControllers.listar)

router.get("/", petControllers.listar)

//ROTA DE DELETAR UM pet
router.post("/deletar/:id", petControllers.deletar)
// EXPORTAR O ROUTER
module.exports = router