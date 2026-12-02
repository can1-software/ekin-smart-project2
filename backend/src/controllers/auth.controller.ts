import { loginUser } from "@/services/auth.service.js"

export const login = async (req, res) => {
    const { email, password } = req.body

    const token = await loginUser(email, password)

    if (!token) {
        return res.status(401).json({
            message: "E-posta veya parola hatalı"
        })
    }

    return res.json({ token })
}

export const me = (req, res) => {
    return res.json({
        user: req.user
    })
}