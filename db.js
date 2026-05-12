const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'cake_admin',       // 改成你的 MySQL 用户名
  password: 'secret123', // 改成你的 MySQL 密码
  database: 'cake_shop',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;