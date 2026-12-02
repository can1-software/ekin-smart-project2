import { z } from "zod"
import mongoose from "mongoose"

export const createMaintenanceValidation = z.object({
    deviceId: z.string()
        .refine(value => mongoose.isObjectIdOrHexString(value), "Geçersiz cihaz ID"),

    type: z.enum(["preventive", "corrective"], {
        error: "Geçersiz bakım türü"
    }),

    description: z.string({ error: "Açıklama zorunludur" })
        .min(1, "Açıklama zorunludur"),

    scheduledAt: z.iso.datetime({
        error: "Geçersiz bakım tarihi"
    })
})