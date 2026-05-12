require('dotenv').config();

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'cake_admin',
  password: process.env.DB_PASSWORD || 'secret123',
  database: process.env.DB_NAME || 'cake_shop',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;