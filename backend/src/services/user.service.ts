import User from "@/models/user.model.js"
import bcrypt from "bcrypt"

export const getUsers = async () => {
    return User.find().sort({ createdAt: -1 })
}

export const createUser = async (data) => {
    const exists = await User.exists({
        email: data.email.toLowerCase()
    })

    if (exists) return null

    return User.create({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: await bcrypt.hash(data.password, 12),
        role: data.role
    })
}