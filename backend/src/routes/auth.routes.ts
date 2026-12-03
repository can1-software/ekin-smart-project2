import { Router } from "express"
import { login, me } from "@/controllers/auth.controller.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { loginValidation } from "@/validations/auth.validation.js"
import { loginLimiter } from "@/middlewares/rateLimit.middleware.js"

const router = Router()

router.post("/login", loginLimiter, validate(loginValidation), login)
router.get("/me", auth(), me)

export default router