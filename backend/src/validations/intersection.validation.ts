import { z } from "zod"

export const createIntersectionValidation = z.object({
    name: z.string({ error: "Kavşak adı zorunludur" })
        .min(1, "Kavşak adı zorunludur"),

    code: z.string({ error: "Kavşak kodu zorunludur" })
        .min(1, "Kavşak kodu zorunludur")
        .toUpperCase(),

    city: z.string({ error: "Şehir zorunludur" })
        .min(1, "Şehir zorunludur"),

    district: z.string({ error: "İlçe zorunludur" })
        .min(1, "İlçe zorunludur"),

    latitude: z.number({ error: "Enlem zorunludur" })
        .min(-90, "Geçersiz enlem")
        .max(90, "Geçersiz enlem"),

    longitude: z.number({ error: "Boylam zorunludur" })
        .min(-180, "Geçersiz boylam")
        .max(180, "Geçersiz boylam"),

    laneCount: z.number({ error: "Şerit sayısı zorunludur" })
        .int("Şerit sayısı tam sayı olmalıdır")
        .min(1, "En az bir şerit olmalıdır"),

    capacity: z.number({ error: "Kapasite zorunludur" })
        .int("Kapasite tam sayı olmalıdır")
        .min(1, "Kapasite en az 1 olmalıdır")
})