import { Router } from "express"
import { index, create } from "@/controllers/trafficMeasurement.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createTrafficMeasurementValidation } from "@/validations/trafficMeasurement.validation.js"

const router = Router()

router.get("/", auth(), index)
router.post("/", 
    auth("admin", "operator"), 
    validate(createTrafficMeasurementValidation), 
    create
)

export default router