import { setTimeout } from "node:timers/promises"
import { getDevices } from "@/services/device.service.js"
import { createTrafficMeasurement } from "@/services/trafficMeasurement.service.js"

const random = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

export const startTrafficSimulator = async () => {
    while (true) {
        const devices = await getDevices({
            type: "vehicle_sensor",
            isActive: true
        })

        for (const device of devices) {
            const measurement = await createTrafficMeasurement({
                deviceId: device._id,
                vehicleCount: random(10, 150),
                averageSpeed: random(10, 90),
                queueLength: random(0, 300)
            })

            if (measurement) {
                console.log(`Measurement created: ${device.code}`)
            }
        }

        await setTimeout(10000)
    }
}