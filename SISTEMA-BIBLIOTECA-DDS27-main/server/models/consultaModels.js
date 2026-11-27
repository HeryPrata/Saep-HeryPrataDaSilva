// IMPORTANDO AS CONFIGURAÇÕES DO BANCO 
const db = require("../config/db.js")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarconsulta: async (data_consulta, valor, id_pet) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_consulta (data_consulta, valor, id_pet)
                      VALUES (?, ?, ?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [data_consulta, valor, id_pet])

        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.insertId
    },
    // READ
    listarconsulta: async () => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_consulta `

        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PRO CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarconsulta: async (id, data_consulta, valor, id_pet) =>{
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_consulta SET data_consulta = ?, valor = ?, id_pet = ? WHERE id_consulta = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [data_consulta, valor, id_pet,id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    // DELETE
    deletarconsulta: async (id) => {
        // VARIÁVEL PRA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_consulta WHERE id_consulta = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },


        buscarPorId: async (id) => {
        const sql = `SELECT * FROM tb_consulta WHERE id_consulta = ?`
        const [resultado] = await db.execute(sql, [id])
        return resultado[0]
    },
}
