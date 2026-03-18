const express = require('express');
const router  = express.Router();
const db      = require('../config/db');

// GET /api/groups — ดึงกลุ่มทั้งหมด
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM user_groups ORDER BY group_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/groups/search?q=keyword — ค้นหากลุ่ม
router.get('/search', async (req, res) => {
  try {
    const q = `%${req.query.q || ''}%`;
    const [rows] = await db.query(
      'SELECT * FROM user_groups WHERE group_name LIKE ? ORDER BY group_id',
      [q]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/groups — เพิ่มกลุ่มใหม่
router.post('/', async (req, res) => {
  const { group_name } = req.body;
  if (!group_name) return res.status(400).json({ error: 'group_name is required' });
  try {
    const [result] = await db.query(
      'INSERT INTO user_groups (group_name) VALUES (?)',
      [group_name]
    );
    res.status(201).json({ group_id: result.insertId, group_name });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ error: 'Group name already exists' });
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/groups/:id — แก้ไขกลุ่ม
router.put('/:id', async (req, res) => {
  const { group_name } = req.body;
  try {
    await db.query(
      'UPDATE user_groups SET group_name = ? WHERE group_id = ?',
      [group_name, req.params.id]
    );
    res.json({ message: 'Updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/groups/:id — ลบกลุ่ม
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM user_groups WHERE group_id = ?', [req.params.id]);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    // FK constraint จะ error ถ้ายังมี users ใช้อยู่
    if (err.code === 'ER_ROW_IS_REFERENCED_2')
      return res.status(409).json({ error: 'Cannot delete: group has users' });
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;