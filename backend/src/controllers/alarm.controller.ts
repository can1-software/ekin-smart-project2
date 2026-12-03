import mongoose from "mongoose"
import { getAlarms, updateAlarmStatus } from "@/services/alarm.service.js"

export const index = async (req, res) => {
    const page = req.query.page ?? 1
    const limit = Math.min(Number(req.query.limit ?? 20), 100)
    const result = await getAlarms(page, limit)

    return res.json(result)
}

export const updateStatus = async (req, res) => {
    const { id } = req.params
    const { status } = req.body

    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({
            message: "Geçersiz alarm ID"
        })
    }

    const result = await updateAlarmStatus(id, status)

    if (!result) {
        return res.status(404).json({
            message: "Alarm bulunamadı"
        })
    }

    if (result.error === "ALARM_ALREADY_RESOLVED") {
        return res.status(409).json({
            message: "Çözülen alarm tekrar açılamaz"
        })
    }

    return res.json({
        message: "Alarm durumu güncellendi"
    })
}
