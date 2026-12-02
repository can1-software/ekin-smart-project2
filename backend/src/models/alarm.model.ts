import mongoose from "mongoose"

const alarmSchema = new mongoose.Schema({
    deviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Device",
        required: true
    },
    intersectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Intersection",
        required: true
    },
    type: {
        type: String,
        enum: ["traffic_congestion", "device_offline", "device_fault"],
        required: true
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high", "critical"],
        required: true
    },
    message: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["open", "acknowledged", "in_progress", "resolved"],
        default: "open"
    }
}, {
    timestamps: true
})

alarmSchema.index({ createdAt: -1 })
alarmSchema.index({
    deviceId: 1,
    type: 1,
    status: 1
})

export default mongoose.model("Alarm", alarmSchema)
