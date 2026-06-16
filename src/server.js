import "dotenv/config"
import app from "./app.js"

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`🛒 Cart API en http://localhost:${PORT}`)
  console.log(`   GET  /api/cart           → ver carrito`)
  console.log(`   POST /api/cart/items     → añadir producto`)
  console.log(`   POST /api/cart/checkout  → checkout`)
})
