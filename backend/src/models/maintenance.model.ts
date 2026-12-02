import mongoose from "mongoose"

const maintenanceSchema = new mongoose.Schema({
    deviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Device",
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        enum: ["preventive", "corrective"],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    scheduledAt: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["scheduled", "in_progress", "completed", "cancelled"],
        default: "scheduled"
    }
}, {
    timestamps: true
})

maintenanceSchema.index({ createdAt: -1 })

export default mongoose.model("Maintenance", maintenanceSchema)
