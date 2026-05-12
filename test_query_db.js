const pool = require('./db');

(async () => {
  try {
    const [rows] = await pool.query('SELECT * FROM cakes LIMIT 10');
    console.log(JSON.stringify(rows, null, 2));
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('ERROR:', err.message);
    process.exit(1);
  }
})();
