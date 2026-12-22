import { defineConfig } from 'vite';

// base './' 让构建产物可以放在任意子路径（例如 GitHub Pages 的仓库目录）下
export default defineConfig({
  base: './',
  server: { port: 5277, strictPort: true, host: '127.0.0.1' },
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
});
