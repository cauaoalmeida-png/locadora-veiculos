require('dotenv').config();
const mysql = require('mysql2/promise');

async function main() {
  const url = new URL(process.env.DATABASE_URL);
  const connection = await mysql.createConnection({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
  });

  await connection.query('CREATE DATABASE IF NOT EXISTS locadora');
  await connection.end();
  console.log('Database locadora is ready');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
