import { getUsers, createUser } from "@/services/user.service.js"

export const index = async (req, res) => {
    const users = await getUsers()

    return res.json({ users })
}

export const create = async (req, res) => {
    const user = await createUser(req.body)

    if (!user) {
        return res.status(409).json({
            message: "Bu e-posta zaten kullanılıyor"
        })
    }

    return res.status(201).json({
        message: "Kullanıcı oluşturuldu"
    })
}