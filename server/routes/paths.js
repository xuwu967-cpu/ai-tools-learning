const express = require('express');
const db = require('../db');
const { authRequired, adminRequired } = require('../middleware/auth');

const router = express.Router();

// 获取所有学习路径（公开）
router.get('/', (req, res) => {
  const paths = db.prepare('SELECT * FROM learning_paths ORDER BY id').all();
  const stagesStmt = db.prepare('SELECT * FROM path_stages WHERE path_id = ? ORDER BY sort_order');

  const result = paths.map(p => {
    const stages = stagesStmt.all(p.id).map(s => ({
      ...s,
      goals: JSON.parse(s.goals || '[]'),
      tool_slugs: JSON.parse(s.tool_slugs || '[]'),
    }));
    return { ...p, stages };
  });

  res.json({ paths: result });
});

// 获取单个学习路径（公开）
router.get('/:id', (req, res) => {
  const path = db.prepare('SELECT * FROM learning_paths WHERE id = ?').get(req.params.id);
  if (!path) return res.status(404).json({ error: '学习路径不存在' });

  const stages = db.prepare('SELECT * FROM path_stages WHERE path_id = ? ORDER BY sort_order').all(path.id);
  // 展开阶段中的工具信息
  const toolStmt = db.prepare('SELECT id, name, icon, vendor, short_desc FROM tools WHERE id = ?');
  const enrichedStages = stages.map(s => {
    const slugs = JSON.parse(s.tool_slugs || '[]');
    return {
      ...s,
      goals: JSON.parse(s.goals || '[]'),
      tool_slugs: slugs,
      tools: slugs.map(slug => toolStmt.get(slug)).filter(Boolean),
    };
  });

  res.json({ ...path, stages: enrichedStages });
});

// 创建学习路径（管理员）
router.post('/', authRequired, adminRequired, (req, res) => {
  const { id, name, icon, short_desc, full_desc, target_audience, stages } = req.body;
  if (!id || !name) return res.status(400).json({ error: 'ID和名称不能为空' });

  const tx = db.transaction(() => {
    db.prepare('INSERT INTO learning_paths (id, name, icon, short_desc, full_desc, target_audience) VALUES (?, ?, ?, ?, ?, ?)').run(
      id, name, icon || '📚', short_desc || '', full_desc || '', target_audience || ''
    );
    if (stages && Array.isArray(stages)) {
      const insert = db.prepare('INSERT INTO path_stages (path_id, stage, title, subtitle, description, goals, tool_slugs, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
      stages.forEach((s, i) => {
        insert.run(id, s.stage, s.title, s.subtitle || '', s.description || '', JSON.stringify(s.goals || []), JSON.stringify(s.tool_slugs || []), i);
      });
    }
  });
  tx();
  res.status(201).json({ success: true });
});

// 更新学习路径（管理员）
router.put('/:id', authRequired, adminRequired, (req, res) => {
  const { name, icon, short_desc, full_desc, target_audience, stages } = req.body;
  const tx = db.transaction(() => {
    db.prepare('UPDATE learning_paths SET name=?, icon=?, short_desc=?, full_desc=?, target_audience=?, updated_at=CURRENT_TIMESTAMP WHERE id=?').run(
      name, icon, short_desc, full_desc, target_audience, req.params.id
    );
    if (stages && Array.isArray(stages)) {
      db.prepare('DELETE FROM path_stages WHERE path_id = ?').run(req.params.id);
      const insert = db.prepare('INSERT INTO path_stages (path_id, stage, title, subtitle, description, goals, tool_slugs, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
      stages.forEach((s, i) => {
        insert.run(req.params.id, s.stage, s.title, s.subtitle || '', s.description || '', JSON.stringify(s.goals || []), JSON.stringify(s.tool_slugs || []), i);
      });
    }
  });
  tx();
  res.json({ success: true });
});

// 删除学习路径（管理员）
router.delete('/:id', authRequired, adminRequired, (req, res) => {
  db.prepare('DELETE FROM path_stages WHERE path_id = ?').run(req.params.id);
  db.prepare('DELETE FROM learning_paths WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
