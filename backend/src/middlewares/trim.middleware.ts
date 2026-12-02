const except = [
    "password",
    "currentPassword",
    "newPassword",
    "passwordConfirmation",
    "token",
    "accessToken",
    "refreshToken"
]

const trimValues = (value, key = "") => {
    if (except.includes(key)) return value

    if (typeof value === "string") {
        return value.trim()
    }

    if (Array.isArray(value)) {
        return value.map(item => trimValues(item))
    }

    if (value && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, value]) => [
                key,
                trimValues(value, key)
            ])
        )
    }

    return value
}

export const trimMiddleware = (req, res, next) => {
    req.body = trimValues(req.body)
    next()
}