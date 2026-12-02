import { Router } from "express"
import { index, create } from "@/controllers/maintenance.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createMaintenanceValidation } from "@/validations/maintenance.validation.js"

const router = Router()

router.get("/", auth(), index)
router.post(
    "/",
    auth("admin", "technician"),
    validate(createMaintenanceValidation),
    create
)

export default router