import TrafficMeasurement from "@/models/trafficMeasurement.model.js"
import Device from "@/models/device.model.js"
import { checkTrafficAlarm } from "@/services/alarm.service.js"
import eventBus from "@/events/eventBus.js"

export const getTrafficMeasurements = async () => {
    return TrafficMeasurement.find()
        .populate("deviceId", "name code")
        .sort({ measuredAt: -1 })
        .limit(100)
}

export const createTrafficMeasurement = async (data) => {
    const device = await Device.findOne({
        _id: data.deviceId,
        type: "vehicle_sensor",
        isActive: true
    })

    if (!device) return null

    const measurement = await TrafficMeasurement.create({
        deviceId: data.deviceId,
        vehicleCount: data.vehicleCount,
        averageSpeed: data.averageSpeed,
        queueLength: data.queueLength
    })

    const wasOffline = device.status === "offline"

    device.lastSeenAt = measurement.measuredAt

    if (wasOffline) {
        device.status = "online"
    }

    await device.save()

    if (wasOffline) {
        eventBus.emit("device:updated", {
            id: device._id,
            status: "online"
        })
    }

    await checkTrafficAlarm(device, measurement)

    eventBus.emit("measurement:created", measurement.toObject())

    return measurement
}