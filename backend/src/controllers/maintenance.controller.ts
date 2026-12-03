import {
    getMaintenances,
    createMaintenance
} from "@/services/maintenance.service.js"

export const index = async (req, res) => {
    const page = req.query.page ?? 1
    const limit = Math.min(Number(req.query.limit ?? 20), 100)
    const result = await getMaintenances(page, limit)

    return res.json(result)
}

export const create = async (req, res) => {
    const maintenance = await createMaintenance(req.body, req.user._id)

    if (!maintenance) {
        return res.status(404).json({
            message: "Aktif cihaz bulunamadı"
        })
    }

    return res.status(201).json({
        message: "Bakım kaydı oluşturuldu"
    })
}
