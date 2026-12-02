import { z } from "zod"

export const createUserValidation = z.object({
    firstName: z.string({ error: "Ad zorunludur" }),

    lastName: z.string({ error: "Soyad zorunludur" }),

    email: z.string({ error: "E-posta zorunludur" })
        .email("Geçerli bir e-posta giriniz"),

    password: z.string({ error: "Parola zorunludur" })
        .min(4, "Parola en az 4 karakter olmalıdır"),

    role: z.enum(["operator", "technician", "viewer"], {
        error: "Geçersiz kullanıcı rolü"
    })
})