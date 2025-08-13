import { Router } from "express"

import {
    getAllJoyas,
    getJoyasByFilters,
    notFound,
    getJoyasById
} from "../src/controllers/joyas.controller.js"

const router = Router()

router.get("/joyas", getAllJoyas)
router.get("/joyas/filtros", getJoyasByFilters)
router.get("/joyas/joya/:id", getJoyasById)
router.use(notFound)

export default router