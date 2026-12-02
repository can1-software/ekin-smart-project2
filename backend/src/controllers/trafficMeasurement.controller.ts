import {
    getTrafficMeasurements,
    createTrafficMeasurement
} from "@/services/trafficMeasurement.service.js"

export const index = async (req, res) => {
    const measurements = await getTrafficMeasurements()

    return res.json({ measurements })
}

export const create = async (req, res) => {
    const measurement = await createTrafficMeasurement(req.body)

    if (!measurement) {
        return res.status(404).json({
            message: "Aktif araç sensörü bulunamadı"
        })
    }

    return res.status(201).json({
        message: "Trafik ölçümü oluşturuldu"
    })
}