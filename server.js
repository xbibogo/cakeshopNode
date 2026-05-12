const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 获取所有蛋糕
app.get('/api/cakes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cakes');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 提交订单（含定制：尺寸、取货时间、评论）
app.post('/api/orders', async (req, res) => {
  const { customer_name, phone, cake_id, size, pickup_time, comments } = req.body;
  if (!customer_name || !phone || !cake_id || !size || !pickup_time) {
    return res.status(400).json({ error: '缺少必填字段' });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO orders (customer_name, phone, cake_id, size, pickup_time, comments)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customer_name, phone, cake_id, size, pickup_time, comments || '']
    );
    res.status(201).json({ id: result.insertId, message: '订单提交成功' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`蛋糕店服务已启动：http://localhost:${PORT}`);
});