import Intersection from "@/models/intersection.model.js"

export const getIntersections = async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit

    const [intersections, total] = await Promise.all([
        Intersection.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Intersection.countDocuments()
    ])

    return {
        intersections,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    }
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
