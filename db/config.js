import pg from "pg"
import "dotenv/config"


const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT } = process.env

const pool = new pg.Pool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    port: DB_PORT,
    allowExitOnIdle: true
})

pool.query("SELECT NOW()", (err, res) => {
    if (err) {
        console.error("Error connecting to the database:", err)
    } else {
        console.log("Connected to the database:", res.rows[0].now)
    }
})

export default pool