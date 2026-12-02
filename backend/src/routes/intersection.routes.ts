import { Router } from "express"
import { index, create } from "@/controllers/intersection.controller.js"
import { auth } from "@/middlewares/auth.middleware.js"
import { validate } from "@/middlewares/validate.middleware.js"
import { createIntersectionValidation } from "@/validations/intersection.validation.js"

const router = Router()

router.get("/", auth(), index)
router.post("/", 
    auth("admin", "operator"), 
    validate(createIntersectionValidation), 
    create
)

export default router