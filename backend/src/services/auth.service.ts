import User from "@/models/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

export const loginUser = async (email, password) => {
    const user = await User.findOne({
        email,
        isActive: true
    }).select("+password")

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return null
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    )

    user.lastLoginAt = new Date()
    await user.save()

    return token
}