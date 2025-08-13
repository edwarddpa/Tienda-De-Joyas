import { obtenerJoyas, obtenerJoyasPorFiltros, prepararHATEOAS, getJoya } from "../models/joyasModel.js"

// get
export const getAllJoyas = async (req, res) => {
    try {
        const queryStrings = req.query
        const joyas = await obtenerJoyas(queryStrings)
        const HATEOAS = await prepararHATEOAS(joyas, queryStrings)
        res.json(HATEOAS)
    } catch (error) {
        res.status(500).json({ error: "Error al obtener joyas", detail: error.message })
    }
}

export const getJoyasByFilters = async (req, res) => {
    try {
        const queryStrings = req.query
        const joyas = await obtenerJoyasPorFiltros(queryStrings)
        res.json(joyas)
    } catch (error) {
        res.status(500).json({ error: "Error al filtrar joyas", detail: error.message })
    }
}

export const getJoyasById = async (req, res) => {
    try {
        const id = req.params.id
        const joya = await getJoya(id)
        res.json(joya)
    } catch (error) {
        res.status(500).json({ error: "Error al obtener joya por id", detail: error.message })
    }
}

export const notFound = (req, res) => {
    res.status(404).send("No se encontró la ruta")
}
