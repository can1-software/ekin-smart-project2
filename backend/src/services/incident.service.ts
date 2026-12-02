import Incident from "@/models/incident.model.js"
import Intersection from "@/models/intersection.model.js"
import eventBus from "@/events/eventBus.js"

export const getIncidents = async () => {
    return Incident.find()
        .populate("intersectionId", "name code")
        .populate("createdBy", "firstName lastName")
        .sort({ createdAt: -1 })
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