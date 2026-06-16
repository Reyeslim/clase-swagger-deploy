import express from "express"
import authRouter from "./routes/auth.js"
import cartRouter from "./routes/cart.js"
import cookieParser from "cookie-parser"

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/cart", cartRouter)

export default app
