import { addAnomaly } from "../Utility/addAnomaly.js"
import { sanitizeData } from "../Utility/sanitizeData.js"
import { getData } from "../Utility/getData.js"
import { getCriticalEvents } from "../Utility/getCriticalEvents.js"
import { telemetryData } from "../Data/telemetryData.js"
import { updateAnomaly } from "../Utility/updateAnomaly.js"
import { deleteAnomaly } from "../Utility/deleteAnomaly.js"

export async function handlePost(req, res) {
    try {
        const incomingData = req.body
        const sanitizedData = sanitizeData(incomingData)
        getCriticalEvents(sanitizedData)
        await addAnomaly(sanitizedData)

        res.status(201).json({ message: "Data logged successfully", data: sanitizedData })
    }
    catch (err) {
        res.status(400).json({ error: "Failed to log data" })
    }
}

export async function handleGet(_req, res) {
    const data = await getData()

    try {
        res.json(data)  //express automatically sets status to 200
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ error: "Failed to fetch data" })
    }
}

export async function handleDelete(req, res) {
    const id = req.params.id
    await deleteAnomaly(id)

    try {
        res.status(200).json({message: 'Anomaly deleted successfully'})
    }
    catch(err) {
        res.status(500).json({error: err})
    }
}

export async function handleUpdate(req, res) {
    const id = req.params.id
    const text = req.body.data
    await updateAnomaly(id, text)

    try {
        res.status(200).json({message: 'Anomaly updated successfully'})
    }
    catch(err) {
        res.status(500).json({error: err})
    }
}

export function handleTelemetryData(_req, res) {
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * telemetryData.length)
        const currentData = telemetryData[randomIndex];
        currentData.timestamp = new Date().toISOString();

        res.write(`data: ${JSON.stringify(currentData)}\n\n`)
    }, 2000)
}