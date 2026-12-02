import mongoose from "mongoose"

const deviceSchema = new mongoose.Schema({
    intersectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Intersection",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    type: {
        type: String,
        enum: ["camera", "vehicle_sensor", "traffic_light"],
        required: true
    },
    status: {
        type: String,
        enum: ["online", "offline", "fault", "maintenance"],
        default: "offline"
    },
    lastSeenAt: {
        type: Date,
        default: null
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
})

deviceSchema.index({ createdAt: -1 })
deviceSchema.index({
    type: 1,
    isActive: 1,
    createdAt: -1
})
deviceSchema.index({
    type: 1,
    isActive: 1,
    status: 1,
    lastSeenAt: 1
})

export default mongoose.model("Device", deviceSchema)
