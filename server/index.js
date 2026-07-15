// 本地开发使用 .env，生产环境使用系统环境变量
try { require('dotenv').config(); } catch(e) { /* .env not required in production */ }
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const toolRoutes = require('./routes/tools');
const pathRoutes = require('./routes/paths');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// API 路由
app.use('/api/auth', authRoutes);
app.use('/api/tools', toolRoutes);
app.use('/api/paths', pathRoutes);

// 健康检查
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// SPA fallback - 所有非 API 请求返回 index.html
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`🚀 皮皮静的AI学堂服务器已启动: http://localhost:${PORT}`);
  console.log(`📦 API 基础路径: http://localhost:${PORT}/api`);
  console.log(`🔑 管理员账号: admin / admin123`);
});
