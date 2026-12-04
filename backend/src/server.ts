import "dotenv/config"
import express from "express"
import cors from "cors"
import connectDB from "@/config/database.js"
import logger from "@/config/logger.js"
import authRoutes from "@/routes/auth.routes.js"
import userRoutes from "@/routes/user.routes.js"
import intersectionRoutes from "@/routes/intersection.routes.js"
import deviceRoutes from "@/routes/device.routes.js"
import trafficMeasurementRoutes from "@/routes/trafficMeasurement.routes.js"
import alarmRoutes from "@/routes/alarm.routes.js"
import { trimMiddleware } from "@/middlewares/trim.middleware.js"
import { errorHandler } from "@/middlewares/error.middleware.js"
import { checkOfflineDevices } from "@/services/alarm.service.js"
import incidentRoutes from "@/routes/incident.routes.js"
import maintenanceRoutes from "@/routes/maintenance.routes.js"
import healthRoutes from "@/routes/health.routes.js"
import { createServer } from "node:http"
import { initSocket } from "@/config/socket.js"
import { startTrafficSimulator } from "@/simulators/traffic.simulator.js"
import helmet from "helmet"
import { apiLimiter } from "@/middlewares/rateLimit.middleware.js"

const app = express()
const server = createServer(app)

initSocket(server)

app.use(helmet())
app.use(cors({
    origin: process.env.FRONTEND_URL
}))
app.use("/api/health", healthRoutes)
app.use("/api", apiLimiter)
app.use(express.json({
    limit: "100kb"
}))
app.use(trimMiddleware)

app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/intersections", intersectionRoutes)
app.use("/api/devices", deviceRoutes)
app.use("/api/traffic-measurements", trafficMeasurementRoutes)
app.use("/api/alarms", alarmRoutes)
app.use("/api/incidents", incidentRoutes)
app.use("/api/maintenances", maintenanceRoutes)

app.use(errorHandler)

const start = async () => {
    await connectDB()

    server.listen(process.env.PORT, () => {
        console.log("Server is running")

        setInterval(() => {
            checkOfflineDevices().catch(err => {
                logger.error({ err }, "Device monitoring error")
            })
        }, 10000)
        
        if (process.env.TRAFFIC_SIMULATOR_ENABLED === "true") {
            startTrafficSimulator().catch(err => {
                logger.error({ err }, "Simulator error")
            })
        }
    })
}

start().catch(err => {
    logger.error({ err }, "Server error")
    process.exitCode = 1
})
