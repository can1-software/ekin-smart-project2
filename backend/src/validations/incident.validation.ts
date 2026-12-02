import { z } from "zod"
import mongoose from "mongoose"

export const createIncidentValidation = z.object({
    intersectionId: z.string()
        .refine(value => mongoose.isObjectIdOrHexString(value), "Geçersiz kavşak ID"),

    type: z.enum(["traffic_accident", "road_closure", "road_work", "traffic_congestion"], {
        error: "Geçersiz olay türü"
    }),

    description: z.string({ error: "Açıklama zorunludur" })
        .min(1, "Açıklama zorunludur"),

    severity: z.enum(["low", "medium", "high", "critical"], {
        error: "Geçersiz önem seviyesi"
    })
})