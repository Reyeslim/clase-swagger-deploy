import jwt from "jsonwebtoken"

export const authMiddleware = (req, res, next) => {
  // leer token de la cookie
  const token = req.cookies?.token

  if (!token) {
    return res.status(401).json({ ok: false, error: "No autenticado" })
  }

  try {
    // verificar y decodificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded // { id, email, role }
    next()
  } catch (error) {
    // Token expirado o manipulado
    res.clearCookie("token") // limpiar cookie inválida
    res.status(401).json({ ok: false, error: "Sesión inválida o expirada" })
  }
}
