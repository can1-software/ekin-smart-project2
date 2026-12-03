import { getPaginatedDevices, createDevice } from "@/services/device.service.js"

export const index = async (req, res) => {
    const page = req.query.page ?? 1
    const limit = Math.min(Number(req.query.limit ?? 20), 100)
    const result = await getPaginatedDevices(page, limit)

    return res.json(result)
}

export const create = async (req, res) => {
    const result = await createDevice(req.body)

    if (result.error === "INTERSECTION_NOT_FOUND") {
        return res.status(404).json({
            message: "Aktif kavşak bulunamadı"
        })
    }

    if (result.error === "DEVICE_ALREADY_EXISTS") {
        return res.status(409).json({
            message: "Bu cihaz kodu zaten kullanılıyor"
        })
    }

    return res.status(201).json({
        message: "Cihaz oluşturuldu"
    })
}
