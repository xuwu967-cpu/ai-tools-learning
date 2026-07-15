const express = require('express');
const db = require('../db');
const { authRequired, adminRequired } = require('../middleware/auth');

const router = express.Router();

// 获取所有工具（公开）
router.get('/', (req, res) => {
  const { category, difficulty, search, sort, featured } = req.query;
  let sql = 'SELECT t.*, c.label as category_label FROM tools t LEFT JOIN categories c ON t.category = c.id WHERE 1=1';
  const params = [];

  if (category) { sql += ' AND t.category = ?'; params.push(category); }
  if (difficulty) { sql += ' AND t.difficulty = ?'; params.push(difficulty); }
  if (featured === '1') { sql += ' AND t.featured = 1'; }
  if (search) { sql += ' AND (t.name LIKE ? OR t.short_desc LIKE ? OR t.vendor LIKE ?)'; params.push(`%${search}%`, `%${search}%`, `%${search}%`); }
  if (sort === 'name') sql += ' ORDER BY t.name ASC';
  else if (sort === 'difficulty') sql += ' ORDER BY CASE t.difficulty WHEN "beginner" THEN 1 WHEN "intermediate" THEN 2 WHEN "advanced" THEN 3 END';
  else sql += ' ORDER BY t.sort_order ASC';

  const tools = db.prepare(sql).all(...params);

  // 为每个工具加载资源
  const resourcesStmt = db.prepare('SELECT * FROM resources WHERE tool_id = ? ORDER BY sort_order');
  const result = tools.map(t => ({
    ...t,
    features: JSON.parse(t.features || '[]'),
    tags: JSON.parse(t.tags || '[]'),
    resources: resourcesStmt.all(t.id),
  }));

  res.json({ tools: result, total: result.length });
});

// 获取单个工具（公开）
router.get('/:id', (req, res) => {
  const tool = db.prepare('SELECT t.*, c.label as category_label FROM tools t LEFT JOIN categories c ON t.category = c.id WHERE t.id = ?').get(req.params.id);
  if (!tool) return res.status(404).json({ error: '工具不存在' });

  const resources = db.prepare('SELECT * FROM resources WHERE tool_id = ? ORDER BY sort_order').all(tool.id);
  res.json({
    ...tool,
    features: JSON.parse(tool.features || '[]'),
    tags: JSON.parse(tool.tags || '[]'),
    resources,
  });
});

// 创建工具（管理员）
router.post('/', authRequired, adminRequired, (req, res) => {
  const { id, name, vendor, icon, category, difficulty, price_type, short_desc, full_desc, website_url, docs_url, features, tags, featured } = req.body;
  if (!id || !name) return res.status(400).json({ error: 'ID和名称不能为空' });

  const existing = db.prepare('SELECT id FROM tools WHERE id = ?').get(id);
  if (existing) return res.status(400).json({ error: '工具ID已存在' });

  db.prepare(`INSERT INTO tools (id, name, vendor, icon, category, difficulty, price_type, short_desc, full_desc, website_url, docs_url, features, tags, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    id, name, vendor || '', icon || '🔧', category || 'text-generation', difficulty || 'beginner', price_type || 'free',
    short_desc || '', full_desc || '', website_url || '', docs_url || '',
    JSON.stringify(features || []), JSON.stringify(tags || []), featured ? 1 : 0
  );
  res.status(201).json({ success: true });
});

// 更新工具（管理员）
router.put('/:id', authRequired, adminRequired, (req, res) => {
  const tool = db.prepare('SELECT id FROM tools WHERE id = ?').get(req.params.id);
  if (!tool) return res.status(404).json({ error: '工具不存在' });

  const { name, vendor, icon, category, difficulty, price_type, short_desc, full_desc, website_url, docs_url, features, tags, featured } = req.body;
  db.prepare(`UPDATE tools SET name=?, vendor=?, icon=?, category=?, difficulty=?, price_type=?, short_desc=?, full_desc=?, website_url=?, docs_url=?, features=?, tags=?, featured=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(
    name, vendor, icon, category, difficulty, price_type, short_desc, full_desc, website_url, docs_url,
    JSON.stringify(features || []), JSON.stringify(tags || []), featured ? 1 : 0, req.params.id
  );
  res.json({ success: true });
});

// 删除工具（管理员）
router.delete('/:id', authRequired, adminRequired, (req, res) => {
  db.prepare('DELETE FROM resources WHERE tool_id = ?').run(req.params.id);
  db.prepare('DELETE FROM tools WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// 获取所有分类（公开）
router.get('/meta/categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY id').all();
  res.json({ categories });
});

module.exports = router;
