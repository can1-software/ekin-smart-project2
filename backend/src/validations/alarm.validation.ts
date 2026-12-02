import { z } from "zod"

export const updateAlarmStatusValidation = z.object({
    status: z.enum(["acknowledged", "in_progress", "resolved"], {
        error: "Geçersiz alarm durumu"
    })
})