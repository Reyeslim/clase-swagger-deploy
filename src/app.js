import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.js"
import cartRouter from "./routes/cart.js"
import cookieParser from "cookie-parser"
import swaggerUi from "swagger-ui-express"
import fs from "node:fs"

// necesarias en type module porque no existen __dirname ni __filename de forma nativa
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const app = express()

app.use(cors())

app.use(express.json())
app.use(cookieParser())

// guardamos la carpeta actual donde se encuentra el archivo y normalizamos con fileURLToPath
const __dirname = dirname(fileURLToPath(import.meta.url))

// Leemos el archivo swagger.json directamente
const swaggerDocument = JSON.parse(
  fs.readFileSync(join(__dirname, "../swagger.json"), "utf8"),
)

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.use("/api/auth", authRouter)
app.use("/api/cart", cartRouter)

export default app
