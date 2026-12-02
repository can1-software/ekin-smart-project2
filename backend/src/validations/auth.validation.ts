import { z } from "zod"

export const loginValidation = z.object({
    email: z.string({ error: "E-posta zorunludur" })
        .trim()
        .toLowerCase()
        .email("Geçerli bir e-posta giriniz"),

    password: z.string({ error: "Parola zorunludur" })
})