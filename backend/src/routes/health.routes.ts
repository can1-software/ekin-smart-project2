import { Router } from "express"
import { live, ready } from "@/controllers/health.controller.js"

const router = Router()

router.use((req, res, next) => {
    res.set("Cache-Control", "no-store")
    next()
})

router.get("/live", live)
router.get("/ready", ready)

export default router
