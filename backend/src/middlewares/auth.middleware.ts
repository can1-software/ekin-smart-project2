import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import User from "@/models/user.model.js"

export const auth = (...roles) => async (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Giriş yapmanız gerekiyor"
        })
    }

    const token = authorization.split(" ")[1]

    let payload

    try {
        payload = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        })
    } catch {
        return res.status(401).json({
            message: "Geçersiz veya süresi dolmuş token"
        })
    }

    if (!mongoose.isObjectIdOrHexString(payload.userId)) {
        return res.status(401).json({
            message: "Geçersiz token"
        })
    }

    const user = await User.findOne({
        _id: payload.userId,
        isActive: true
    })

    if (!user) {
        return res.status(401).json({
            message: "Kullanıcı bulunamadı veya pasif"
        })
    }

    if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({
            message: "Bu işlem için yetkiniz bulunmuyor"
        })
    }

    req.user = user

    next()
}