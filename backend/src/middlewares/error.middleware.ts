import logger from "@/config/logger.js"

export const errorHandler = (err, req, res, next) => {
    logger.error({ err }, "Application error")

    if (err.type === "entity.too.large") {
        return res.status(413).json({
            message: "Veri boyutu fazla hatası"
        })
    }

    return res.status(500).json({
        message: process.env.APP_DEBUG === "true"
            ? err.message
            : "Bilinmeyen hata"
    })
}