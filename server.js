import express from "express"

import joyasRoutes from "./routes/joyas.routes.js"
import { travelLog } from "./middleware/joyas.middleware.js"


const PORT = process.env.PORT || 3000
const app = express()
app.use(express.json())
app.use(travelLog)

app.use(joyasRoutes)

app.listen(PORT, () => console.log(`Server is running on port http://localhost:${PORT}`))