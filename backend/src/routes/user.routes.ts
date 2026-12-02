import { Router } from "express"
import { index, create } from "@/controllers/user.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createUserValidation } from "@/validations/user.validation.js"

const router = Router()

router.use(auth("admin"))

router.get("/", index)
router.post("/", validate(createUserValidation), create)

export default router