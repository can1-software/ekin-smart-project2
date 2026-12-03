import Incident from "@/models/incident.model.js"
import Intersection from "@/models/intersection.model.js"
import eventBus from "@/events/eventBus.js"

export const getIncidents = async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit

    const [incidents, total] = await Promise.all([
        Incident.find()
            .populate("intersectionId", "name code")
            .populate("createdBy", "firstName lastName")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Incident.countDocuments()
    ])

    return {
        incidents,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
}

export const createIncident = async (data, userId) => {
    const intersection = await Intersection.exists({
        _id: data.intersectionId,
        isActive: true
    })

    if (!intersection) return null

    const incident = await Incident.create({
        intersectionId: data.intersectionId,
        createdBy: userId,
        type: data.type,
        description: data.description,
        severity: data.severity
    })

    eventBus.emit("incident:created", {
        id: incident._id
    })

    return incident
}
