import mongoose from "mongoose"

const trafficMeasurementSchema = new mongoose.Schema({
    deviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Device",
        required: true
    },
    vehicleCount: {
        type: Number,
        required: true
    },
    averageSpeed: {
        type: Number,
        required: true
    },
    queueLength: {
        type: Number,
        required: true
    },
    measuredAt: {
        type: Date,
        default: Date.now
    }
}, {
    collection: "traffic_measurements"
})

trafficMeasurementSchema.index({ measuredAt: -1 })
trafficMeasurementSchema.index({
    deviceId: 1,
    measuredAt: -1
})

export default mongoose.model("TrafficMeasurement", trafficMeasurementSchema)