// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarpet: async (nome, tipo, raca, id_usuario) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_pet (nome, tipo, raca, id_usuario)
                      VALUES (?, ?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, tipo, raca, id_usuario])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarpet: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_pet `

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarpet: async (id, nome, tipo, raca, id_usuario) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_pet SET nome = ?, tipo = ?, raca = ?, id_usuario = ? WHERE id_pet = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome, tipo, raca, id_usuario,id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // DELETE
    deletarpet: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_pet WHERE id_pet = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },


        buscarPorId: async (id) => {
        const sql = `SELECT * FROM tb_pet WHERE id_pet = ?`
        const [resultado] = await db.execute(sql, [id])
        return resultado[0]
    },
}
