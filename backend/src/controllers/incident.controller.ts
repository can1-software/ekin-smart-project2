import { getIncidents, createIncident } from "@/services/incident.service.js"

export const index = async (req, res) => {
    const page = req.query.page ?? 1
    const limit = Math.min(Number(req.query.limit ?? 20), 100)
    const result = await getIncidents(page, limit)

    return res.json(result)
}

export const create = async (req, res) => {
    const incident = await createIncident(req.body, req.user._id)

    if (!incident) {
        return res.status(404).json({
            message: "Aktif kavşak bulunamadı"
        })
    }

    return res.status(201).json({
        message: "Olay oluşturuldu"
    })
}
