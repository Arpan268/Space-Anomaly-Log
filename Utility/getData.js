import { pool } from '../Data/db.js'

export async function getData() {
    try {
        const result = await pool.query('SELECT * FROM anomalies ORDER BY timestamp DESC')
        return result.rows
    }

    catch (err) {
        console.log('Database error fetching data:', err)
        return []
    }
}