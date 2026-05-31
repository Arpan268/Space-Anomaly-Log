import { pool } from '../Data/db.js'

export async function deleteAnomaly(id) {
    try {
        const response = await pool.query(`DELETE FROM anomalies WHERE id = $1`, [id])
        return response
    }
    catch (err) {
        console.error(err)
    }
}