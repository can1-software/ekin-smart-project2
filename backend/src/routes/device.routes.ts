import { Router } from "express"
import { index, create } from "@/controllers/device.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createDeviceValidation } from "@/validations/device.validation.js"

const router = Router()

router.get("/", auth(), index)
router.post("/", auth("admin", "operator"), validate(createDeviceValidation), create)

export default router