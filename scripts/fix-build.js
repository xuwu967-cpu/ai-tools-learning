// 构建后处理：将 type="module" 脚本转换为普通 script 标签
import { readFileSync, writeFileSync } from 'fs';

const htmlPath = 'dist/index.html';
let html = readFileSync(htmlPath, 'utf-8');

// 移除 type="module" 和 crossorigin 属性，使脚本能在所有环境运行
html = html.replace(/<script type="module" crossorigin>/g, '<script>');

// 移除模块预加载 polyfill（不再需要）
html = html.replace(
  /<script>\(function\(\)\{const t=document\.createElement\("link"\)\.relList[\s\S]*?\}\)\(\)\);<\/script>/,
  ''
);

writeFileSync(htmlPath, html);
console.log('✓ 已将 type="module" 转换为普通 script');
