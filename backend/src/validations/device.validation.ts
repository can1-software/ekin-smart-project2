import { z } from "zod"
import mongoose from "mongoose"

export const createDeviceValidation = z.object({
    intersectionId: z.string()
        .refine(value => mongoose.isObjectIdOrHexString(value), "Geçersiz kavşak ID"),

    name: z.string({ error: "Cihaz adı zorunludur" })
        .min(1, "Cihaz adı zorunludur"),

    code: z.string({ error: "Cihaz kodu zorunludur" })
        .min(1, "Cihaz kodu zorunludur")
        .toUpperCase(),

    type: z.enum(["camera", "vehicle_sensor", "traffic_light"], {
        error: "Geçersiz cihaz türü"
    })
})