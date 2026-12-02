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

export default mongoose.model("Device", deviceSchema)