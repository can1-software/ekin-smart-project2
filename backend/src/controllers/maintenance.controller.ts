import {
    getMaintenances,
    createMaintenance
} from "@/services/maintenance.service.js"

export const index = async (req, res) => {
    const maintenances = await getMaintenances()

    return res.json({ maintenances })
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