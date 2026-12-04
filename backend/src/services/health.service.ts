import mongoose from "mongoose"

export const isDatabaseReady = async () => {
    const connection = mongoose.connection

    if (connection.readyState !== 1 || !connection.db) return false

    try {
        const result = await connection.db.command({ ping: 1 }, {
            signal: AbortSignal.timeout(1000)
        })

        return result.ok === 1 && connection.readyState === 1
    } catch {
        return false
    }
}
