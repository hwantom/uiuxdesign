import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3000);

const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp'],
  ['.woff', 'font/woff'],
  ['.woff2', 'font/woff2'],
  ['.ttf', 'font/ttf'],
  ['.otf', 'font/otf'],
  ['.jsx', 'text/javascript; charset=utf-8'],
  ['.ts', 'text/javascript; charset=utf-8'],
  ['.tsx', 'text/javascript; charset=utf-8'],
]);

function isInsideRoot(filePath) {
  const relative = path.relative(root, filePath);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

function resolveRequest(pathname) {
  const cleanPath = decodeURIComponent(pathname).replace(/^\/+/, '');
  const direct = path.join(root, cleanPath);
  const candidates = [
    direct,
    `${direct}.tsx`,
    `${direct}.ts`,
    `${direct}.js`,
    `${direct}.css`,
    path.join(direct, 'index.tsx'),
  ];

  return candidates.find((candidate) => isInsideRoot(candidate) && fs.existsSync(candidate));
}

function transformTs(filePath) {
  const source = fs.readFileSync(filePath, 'utf8')
    .replace(/^\s*import\s+['"][^'"]+\.css['"];\s*$/gm, '');
  return ts.transpileModule(source, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ES2020,
      jsx: ts.JsxEmit.ReactJSXDev,
      jsxImportSource: 'react',
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      esModuleInterop: true,
      isolatedModules: true,
    },
    fileName: filePath,
  }).outputText;
}

function transformCss(filePath) {
  return fs.readFileSync(filePath, 'utf8')
    .replace(/@import\s+["']tailwindcss["'];?\s*/g, '')
    .replace(/@theme\s*\{[\s\S]*?\}\s*/g, `:root {
  --color-base: #E7DFD8;
  --color-primary: #E7DFD8;
  --color-primary-dark: #A67C52;
  --color-background: #F8F6F4;
  --color-surface: #FFFFFF;
  --color-bg-base: #FDFBF9;
  --color-text-main: #423E3B;
  --color-text-muted: #827A73;
  --color-text-sub: #827A73;
  --color-text-highlight: #2A2826;
  --color-secondary: #423E3B;
  --color-accent: #E7DFD8;
  --color-point: #B57E42;
  --color-point-strong: #2A2826;
  --font-sans: 'Pretendard Variable', 'Pretendard', 'Inter', 'Noto Sans KR', system-ui, -apple-system, sans-serif;
  --font-heading: 'HSJandari', 'Pretendard Variable', 'Pretendard', sans-serif;
}
`);
}

function indexHtml() {
  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>만장일치 - 통인시장 대시보드</title>
    <script>
      tailwind = {
        config: {
          theme: {
            extend: {
              colors: {
                base: '#E7DFD8',
                primary: '#E7DFD8',
                'primary-dark': '#A67C52',
                background: '#F8F6F4',
                surface: '#FFFFFF',
                'bg-base': '#FDFBF9',
                'text-main': '#423E3B',
                'text-muted': '#827A73',
                'text-sub': '#827A73',
                'text-highlight': '#2A2826',
                secondary: '#423E3B',
                accent: '#E7DFD8',
                point: '#B57E42',
                'point-strong': '#2A2826'
              },
              fontFamily: {
                sans: ['"Pretendard Variable"', 'Pretendard', 'Inter', 'Noto Sans KR', 'system-ui', 'sans-serif'],
                heading: ['HSJandari', '"Pretendard Variable"', 'Pretendard', 'sans-serif']
              }
            }
          }
        }
      };
    </script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="/src/index.css" />
    <script type="importmap">
      {
        "imports": {
          "react": "https://esm.sh/react@19.2.7",
          "react-dom/client": "https://esm.sh/react-dom@19.2.7/client",
          "react/jsx-dev-runtime": "https://esm.sh/react@19.2.7/jsx-dev-runtime",
          "lucide-react": "https://esm.sh/lucide-react@0.546.0?external=react"
        }
      }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
}

const server = http.createServer((request, response) => {
  try {
    const url = new URL(request.url || '/', `http://${request.headers.host}`);
    if (url.pathname === '/' || url.pathname === '/index.html') {
      response.writeHead(200, {'content-type': 'text/html; charset=utf-8'});
      response.end(indexHtml());
      return;
    }

    const filePath = resolveRequest(url.pathname);
    if (!filePath) {
      response.writeHead(404, {'content-type': 'text/plain; charset=utf-8'});
      response.end('Not found');
      return;
    }

    const ext = path.extname(filePath);
    if (ext === '.ts' || ext === '.tsx') {
      response.writeHead(200, {'content-type': 'text/javascript; charset=utf-8'});
      response.end(transformTs(filePath));
      return;
    }

    if (ext === '.css') {
      response.writeHead(200, {'content-type': 'text/css; charset=utf-8'});
      response.end(transformCss(filePath));
      return;
    }

    response.writeHead(200, {'content-type': mimeTypes.get(ext) || 'application/octet-stream'});
    fs.createReadStream(filePath).pipe(response);
  } catch (error) {
    response.writeHead(500, {'content-type': 'text/plain; charset=utf-8'});
    response.end(error instanceof Error ? error.message : String(error));
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Custom dev server running at http://localhost:${port}/`);
});
