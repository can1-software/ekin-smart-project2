import {
    getIntersections,
    createIntersection
} from "@/services/intersection.service.js"

export const index = async (req, res) => {
    const page = req.query.page ?? 1
    const limit = Math.min(Number(req.query.limit ?? 20), 100)
    const result = await getIntersections(page, limit)

    return res.json(result)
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
