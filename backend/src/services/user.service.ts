import User from "@/models/user.model.js"
import bcrypt from "bcrypt"

export const getUsers = async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
        User.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        User.countDocuments()
    ])

    return {
        users,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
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
