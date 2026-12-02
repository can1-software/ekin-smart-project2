import Intersection from "@/models/intersection.model.js"

export const getIntersections = async () => {
    return Intersection.find().sort({ createdAt: -1 })
}

export const createIntersection = async (data) => {
    const exists = await Intersection.exists({ code: data.code })

    if (exists) return null

    return Intersection.create({
        name: data.name,
        code: data.code,
        city: data.city,
        district: data.district,
        latitude: data.latitude,
        longitude: data.longitude,
        laneCount: data.laneCount,
        capacity: data.capacity
    })
}