import {
    getIntersections,
    createIntersection
} from "@/services/intersection.service.js"

export const index = async (req, res) => {
    const intersections = await getIntersections()

    return res.json({ intersections })
}

export const create = async (req, res) => {
    const intersection = await createIntersection(req.body)

    if (!intersection) {
        return res.status(409).json({
            message: "Bu kavşak kodu zaten kullanılıyor"
        })
    }

    return res.status(201).json({
        message: "Kavşak oluşturuldu"
    })
}