import { Router } from "express"
import { index, updateStatus } from "@/controllers/alarm.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { updateAlarmStatusValidation } from "@/validations/alarm.validation.js"

const router = Router()

router.get("/", auth(), index)
router.patch("/:id/status", 
    auth("admin", "operator"), 
    validate(updateAlarmStatusValidation), 
    updateStatus
)

export default router