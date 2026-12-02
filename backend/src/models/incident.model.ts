import mongoose from "mongoose"

const incidentSchema = new mongoose.Schema({
    intersectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Intersection",
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    type: {
        type: String,
        enum: ["traffic_accident", "road_closure", "road_work", "traffic_congestion"],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high", "critical"],
        required: true
    },
    status: {
        type: String,
        enum: ["open", "in_progress", "resolved"],
        default: "open"
    }
}, {
    timestamps: true
})

incidentSchema.index({ createdAt: -1 })

export default mongoose.model("Incident", incidentSchema)
