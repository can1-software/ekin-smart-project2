import { Server } from "socket.io"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import User from "@/models/user.model.js"
import eventBus from "@/events/eventBus.js"

export const initSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: process.env.FRONTEND_URL || "http://localhost:5173"
        }
    })

    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token

            if (!token) {
                return next(new Error("Giriş yapmanız gerekiyor"))
            }

            const payload = jwt.verify(token, process.env.JWT_SECRET, {
                algorithms: ["HS256"]
            })

            if (!mongoose.isObjectIdOrHexString(payload.userId)) {
                return next(new Error("Geçersiz oturum"))
            }

            const user = await User.exists({
                _id: payload.userId,
                isActive: true
            })

            if (!user) {
                return next(new Error("Geçersiz oturum"))
            }

            socket.data.userId = user._id
            socket.data.expiresAt = payload.exp * 1000

            next()
        } catch {
            next(new Error("Bağlantı doğrulanamadı"))
        }
    })

    io.on("connection", socket => {
        console.log("Socket connected:", socket.id)
    
        const timeout = setTimeout(() => {
            socket.disconnect(true)
        }, Math.max(0, socket.data.expiresAt - Date.now()))
    
        socket.on("disconnect", () => {
            clearTimeout(timeout)
            console.log("Socket disconnected:", socket.id)
        })
    })

    const events = [
        "incident:created",
        "measurement:created",
        "alarm:created",
        "alarm:updated",
        "device:updated"
    ]
    
    for (const event of events) {
        eventBus.on(event, data => {
            io.emit(event, data)
        })
    }

    return io
}