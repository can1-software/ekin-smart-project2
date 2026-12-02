import "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import connectDB from "@/config/database.js"
import User from "@/models/user.model.js"

const adminSeed = async () => {
    try {
        await connectDB()

        const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

        const adminExists = await User.findOne({
            email: ADMIN_EMAIL
        })

        if (!adminExists) {
            await User.create({
                firstName: "Admin",
                lastName: "Surname",
                email: ADMIN_EMAIL,
                password: await bcrypt.hash(ADMIN_PASSWORD, 12),
                role: "admin"
            })

            console.log("Admin account created")
        } else {
            console.log("Admin account already exists")
        }

    } catch (err) {
        console.error("Seed error:", err)
        process.exitCode = 1
    } finally {
        await mongoose.disconnect()
    }
}

adminSeed()