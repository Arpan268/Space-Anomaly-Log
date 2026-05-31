import { pool } from '../Data/db.js'

export async function updateAnomaly(id, data) {
    try {
        const query = `UPDATE anomalies SET details = $1 WHERE id = $2`
        const response = await pool.query(query, [data, id])
        return response
    }
    catch (err) {
        console.error(err)
    }
}