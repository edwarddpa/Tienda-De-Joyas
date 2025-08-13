import pool from "../../db/config.js"
import format from "pg-format"

export const prepararHATEOAS = async (joyas, queryStrings) => {
    const { limits } = queryStrings
    const { page } = queryStrings
    console.log(page)
    if (limits) {
        const results = joyas.map((m) => {
            return {
                name: m.nombre,
                href: `http://localhost:3000/joyas/joya/${m.id}`,
            }
        })
        .slice(0, limits)
        const { rows:totalJoyas } = await pool.query("SELECT * FROM inventario")
        const total = joyas.length
        const HATEOAS = {
            total,
            stockTotal: totalJoyas.length,
            results
        }
        return HATEOAS
    } else {
        const results = joyas.map((m) => {
            return {
                name: m.nombre,
                href: `http://localhost:3000/joyas/joya/${m.id}`,

            }
        })
        .slice(0, 10)
        const { rows: totalJoyas } = await pool.query("SELECT * FROM inventario")
        const total = joyas.length
        const HATEOAS = {
            total,
            stockTotal: totalJoyas.length,
            results
        }
        return HATEOAS
    }
}

export const obtenerJoyas = async ({ limits = 1000, order_by = "id_ASC", page = 1 }) => {
    const [campo, direccion] = order_by.split("_")
    const offset = (page - 1) * limits
    const formattedQuery = format(
        "SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s",
        campo,
        direccion,
        limits,
        offset
    )
    const { rows: joyas } = await pool.query(formattedQuery)
    return joyas
}

export const obtenerJoyasPorFiltros = async ({ precio_max, categoria, metal }) => {
    let filtros = []
    const values = []

    if (precio_max) {
        filtros.push(`precio <= $${values.length + 1}`)
        values.push(precio_max)
    }
    if (categoria) {
        filtros.push(`categoria = $${values.length + 1}`)
        values.push(categoria)
    }
    if (metal) {
        filtros.push(`metal = $${values.length + 1}`)
        values.push(metal)
    }
    let consulta = "SELECT * FROM inventario"
    if (filtros.length > 0) {
        consulta += ` WHERE ${filtros.join(" AND ")}`
    }

    const { rows: joyas } = await pool.query(consulta, values)
    return joyas
}

export const getJoya = async (id) => {
    const values = [id]
    const consulta = "SELECT * FROM inventario WHERE id = $1"
    const { rows: joya } = await pool.query(consulta, values)
    return joya
}
