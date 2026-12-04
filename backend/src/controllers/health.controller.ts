import { isDatabaseReady } from "@/services/health.service.js"

export const live = (req, res) => {
    return res.json({ status: "healthy" })
}

export const ready = async (req, res) => {
    const healthy = await isDatabaseReady()

    return res.status(healthy ? 200 : 503).json({
        status: healthy ? "healthy" : "unhealthy",
        database: healthy ? "connected" : "unavailable"
    })
}
