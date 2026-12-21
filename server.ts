import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.set('trust proxy', true);

  const hasBuiltDist = fs.existsSync(path.join(distDir, 'index.html'));

  if (hasBuiltDist) {
    app.use(
      express.static(distDir, {
        index: ['index.html'],
        redirect: false,
        setHeaders(res: Response, filePath: string) {
          const normalized = filePath.replace(/\\/g, '/');
          if (
            normalized.includes('/dist/assets/') &&
            (normalized.endsWith('.js') || normalized.endsWith('.css'))
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (
            normalized.endsWith('.png') ||
            normalized.endsWith('.jpg') ||
            normalized.endsWith('.jpeg') ||
            normalized.endsWith('.ico') ||
            normalized.endsWith('.webp') ||
            normalized.endsWith('.svg') ||
            normalized.endsWith('.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          } else if (normalized.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );

    // Handle clean URLs without trailing slash matching pre-rendered folders
    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }

      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const candidateHtml = cleanPath
        ? path.join(distDir, cleanPath, 'index.html')
        : path.join(distDir, 'index.html');

      if (candidateHtml.startsWith(distDir) && fs.existsSync(candidateHtml)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(candidateHtml);
        return;
      }

      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(
      `Percepción Universal server listening on http://0.0.0.0:${port} (${
        hasBuiltDist ? 'bundled-dist' : 'vite-dev'
      })`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
