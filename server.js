import express from 'express'
import { handlePost, handleGet, handleTelemetryData, handleDelete, handleUpdate } from './Route-Handlers/handleRoutes.js'

const app = express()

app.use(express.static('Front-end'))
app.use(express.json())

app.get('/apikey', handleGet)
app.post('/apikey', handlePost)
app.get('/api/telemetryData', handleTelemetryData)
app.delete('/apikey/:id', handleDelete)
app.put('/apikey/:id', handleUpdate)

app.listen(8000, () => console.log('Server running on http://localhost:8000'))