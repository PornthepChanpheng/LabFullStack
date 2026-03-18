const express  = require('express');
const router   = express.Router();
const db       = require('../config/db');
const bcrypt   = require('bcryptjs');

const SALT_ROUNDS = 10;

// GET /api/users — ดึง users ทั้งหมด พร้อมชื่อกลุ่ม (JOIN)
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.user_id, u.username, u.group_id, u.created_at,
             g.group_name
      FROM users u
      JOIN user_groups g ON u.group_id = g.group_id
      ORDER BY u.user_id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/users/search?q=keyword — ค้นหา user
router.get('/search', async (req, res) => {
  try {
    const q = `%${req.query.q || ''}%`;
    const [rows] = await db.query(`
      SELECT u.user_id, u.username, u.group_id, u.created_at,
             g.group_name
      FROM users u
      JOIN user_groups g ON u.group_id = g.group_id
      WHERE u.username LIKE ? OR g.group_name LIKE ?
      ORDER BY u.user_id
    `, [q, q]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/users — เพิ่ม user ใหม่ (hash password)
router.post('/', async (req, res) => {
  const { username, password, group_id } = req.body;
  if (!username || !password || !group_id)
    return res.status(400).json({ error: 'username, password, group_id are required' });
  try {
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const [result] = await db.query(
      'INSERT INTO users (username, password, group_id) VALUES (?, ?, ?)',
      [username, hashed, group_id]
    );
    res.status(201).json({ user_id: result.insertId, username, group_id });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ error: 'Username already exists' });
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/users/:id — แก้ไข user (password optional)
router.put('/:id', async (req, res) => {
  const { username, password, group_id } = req.body;
  try {
    if (password) {
      const hashed = await bcrypt.hash(password, SALT_ROUNDS);
      await db.query(
        'UPDATE users SET username=?, password=?, group_id=? WHERE user_id=?',
        [username, hashed, group_id, req.params.id]
      );
    } else {
      await db.query(
        'UPDATE users SET username=?, group_id=? WHERE user_id=?',
        [username, group_id, req.params.id]
      );
    }
    res.json({ message: 'Updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/users/:id — ลบ user
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE user_id = ?', [req.params.id]);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;