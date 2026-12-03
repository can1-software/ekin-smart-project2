import Device from "@/models/device.model.js"
import Intersection from "@/models/intersection.model.js"

export const getPaginatedDevices = async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit

    const [devices, total] = await Promise.all([
        Device.find()
            .populate("intersectionId", "name code")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Device.countDocuments()
    ])

    return {
        devices,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
}

export const getDevices = async (filters = {}) => {
    return Device.find(filters)
        .populate("intersectionId", "name code")
        .sort({ createdAt: -1 })
}

export const createDevice = async (data) => {
    const intersection = await Intersection.exists({
        _id: data.intersectionId,
        isActive: true
    })

    if (!intersection) {
        return { error: "INTERSECTION_NOT_FOUND" }
    }

    const exists = await Device.exists({ code: data.code })

    if (exists) {
        return { error: "DEVICE_ALREADY_EXISTS" }
    }

    const device = await Device.create({
        intersectionId: data.intersectionId,
        name: data.name,
        code: data.code,
        type: data.type
    })

    return { device }
}
