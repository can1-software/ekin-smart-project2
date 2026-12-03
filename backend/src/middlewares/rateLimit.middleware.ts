import rateLimit from "express-rate-limit"

export const apiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyiniz."
    }
})

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 9,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Çok fazla giriş denemesi yaptınız. Lütfen daha sonra tekrar deneyin."
    }
})