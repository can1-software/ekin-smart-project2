import logger from "@/config/logger.js"

export const errorHandler = (err, req, res, next) => {
    logger.error({ err }, "Application error")

    return res.status(500).json({
        message: process.env.APP_DEBUG === "true"
            ? err.message
            : "Bilinmeyen hata"
    })
}