import { pool } from '../Data/db.js'

export async function addAnomaly(data) {
    try {
        const query = `INSERT INTO anomalies (location, severity, details)
        VALUES ($1, $2, $3)`
        const values = [data.location, data.severity, data.details]
        await pool.query (query, values)
    }

    catch (err) {
        console.log('Database error adding anomaly:', err)
    }
}