import mongoose from "mongoose"
import mongoosePaginate from "mongoose-paginate-v2"

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["admin", "operator", "technician", "viewer"],
        default: "viewer"
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLoginAt: {
        type: Date,
        default: null
    },
}, {
    timestamps: true
})

userSchema.index({ createdAt: -1 })

userSchema.plugin(mongoosePaginate)

export default mongoose.model("User", userSchema)
