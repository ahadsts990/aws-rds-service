import "dotenv/config"
import mysql2 from "mysql2/promise"

const mySqlPool = mysql2.createPool({
    host: process.env.MY_SQL_HOST,
    user: process.env.MY_SQL_USER,
    password: process.env.MY_SQL_PASSWORD,
    database: process.env.MY_SQL_DB,
    port: process.env.MY_SQL_PORT
})

export const connect_db = () => {
    mySqlPool.query('SELECT 1')
        .then(() => {
            console.log('my-sql database connected')
        }).catch((err) => {
            console.error(err)
        })
}

export default mySqlPool

export const initializeDatabase = async () => {
    try {
        await mySqlPool.query(`
            CREATE TABLE IF NOT EXISTS posts_table (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                text TEXT NOT NULL,
                created_on DATE NOT NULL
            )
        `);
        console.log("✅ 'posts_table' checked/created");
    } catch (err) {
        console.error("❌ Failed to create table:", err.message);
        throw err;
    }
};
