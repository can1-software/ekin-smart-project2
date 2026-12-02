import { Router } from "express"
import { index, create } from "@/controllers/incident.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createIncidentValidation } from "@/validations/incident.validation.js"

const router = Router()

router.get("/", auth(), index)
router.post("/", 
    auth("admin", "operator"), 
    validate(createIncidentValidation), 
    create
)

export default router