import Maintenance from "@/models/maintenance.model.js"
import Device from "@/models/device.model.js"

export const getMaintenances = async () => {
    return Maintenance.find()
        .populate("deviceId", "name code type")
        .populate("createdBy", "firstName lastName")
        .sort({ createdAt: -1 })
}

export const createMaintenance = async (data, userId) => {
    const device = await Device.exists({
        _id: data.deviceId,
        isActive: true
    })

    if (!device) return null

    return Maintenance.create({
        deviceId: data.deviceId,
        createdBy: userId,
        type: data.type,
        description: data.description,
        scheduledAt: data.scheduledAt
    })
}