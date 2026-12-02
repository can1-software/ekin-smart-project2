import { z } from "zod"
import mongoose from "mongoose"

export const createTrafficMeasurementValidation = z.object({
    deviceId: z.string()
        .refine(value => mongoose.isObjectIdOrHexString(value), "Geçersiz cihaz ID"),

    vehicleCount: z.number().int().min(0),

    averageSpeed: z.number().min(0),

    queueLength: z.number().min(0)
})