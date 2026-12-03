import Alarm from "@/models/alarm.model.js"
import Intersection from "@/models/intersection.model.js"
import Device from "@/models/device.model.js"
import eventBus from "@/events/eventBus.js"

export const getAlarms = async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit

    const [alarms, total] = await Promise.all([
        Alarm.find()
            .populate("deviceId", "name code")
            .populate("intersectionId", "name code")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Alarm.countDocuments()
    ])

    return {
        alarms,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
}

export const updateAlarmStatus = async (id, status) => {
    const alarm = await Alarm.findById(id)

    if (!alarm) return null

    if (alarm.status === "resolved" && status !== "resolved") {
        return { error: "ALARM_ALREADY_RESOLVED" }
    }

    if (alarm.status === status) return alarm

    alarm.status = status

    await alarm.save()

    eventBus.emit("alarm:updated", {
        id: alarm._id
    })

    return alarm
}

export const checkTrafficAlarm = async (device, measurement) => {
    const intersection = await Intersection.findOne({
        _id: device.intersectionId,
        isActive: true
    })

    if (!intersection) return

    const capacity = intersection.capacity / 12
    const density = (measurement.vehicleCount / capacity) * 100

    if (density < 90) return

    const exists = await Alarm.exists({
        deviceId: device._id,
        type: "traffic_congestion",
        status: { $ne: "resolved" }
    })

    if (exists) return

    const alarm = await Alarm.create({
        deviceId: device._id,
        intersectionId: intersection._id,
        type: "traffic_congestion",
        severity: "high",
        message: "Kritik trafik yoğunluğu tespit edildi"
    })

    eventBus.emit("alarm:created", {
        id: alarm._id
    })
}

export const checkOfflineDevices = async () => {
    const cutoff = new Date(Date.now() - 60000)

    const devices = await Device.find({
        type: "vehicle_sensor",
        isActive: true,
        status: "online",
        lastSeenAt: { $lte: cutoff }
    })

    for (const device of devices) {
        const result = await Device.updateOne({
            _id: device._id,
            status: "online",
            lastSeenAt: { $lte: cutoff }
        }, {
            status: "offline"
        })

        if (!result.modifiedCount) continue

        eventBus.emit("device:updated", {
            id: device._id,
            status: "offline"
        })

        const exists = await Alarm.exists({
            deviceId: device._id,
            type: "device_offline",
            status: { $ne: "resolved" }
        })

        if (exists) continue

        const alarm = await Alarm.create({
            deviceId: device._id,
            intersectionId: device.intersectionId,
            type: "device_offline",
            severity: "critical",
            message: "Cihaz bağlantısı kesildi"
        })

        eventBus.emit("alarm:created", {
            id: alarm._id
        })
    }
}
