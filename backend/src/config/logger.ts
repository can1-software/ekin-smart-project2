import pino from "pino"

const logger = pino({
    level: "error",
    transport: {
        targets: [
            {
                target: "pino-pretty",
                level: "error"
            },
            {
                target: "pino/file",
                level: "error",
                options: {
                    destination: "logs/error.log",
                    mkdir: true
                }
            }
        ]
    }
})

export default logger