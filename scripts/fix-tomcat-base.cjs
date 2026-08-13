const fs = require('fs');
const path = require('path');

const contextPath = '/autoload_v2';
const outDir = path.join(__dirname, '..', 'out');
const deployDir = path.join(__dirname, '..', 'autoload_v2');

function rewriteContent(content, ext) {
  let rewritten = content;

  if (ext === '.html') {
    rewritten = rewritten.replace(/(href|src)=(['"])(\/)(?!\/)(?!autoload_v2)/g, (_m, attr, quote) => {
      return `${attr}=${quote}${contextPath}/`;
    });
    rewritten = rewritten.replace(/url\(\s*(['"]?)\/(?!\/)(?!autoload_v2)/g, (_m, quote) => {
      return `url(${quote || ''}${contextPath}/`;
    });

    if (!rewritten.includes('<base href="/autoload_v2/">')) {
      rewritten = rewritten.replace(/<head>/i, '<head><base href="/autoload_v2/">');
    }
  }

  if (ext === '.css' || ext === '.js' || ext === '.json' || ext === '.txt' || ext === '.xml' || ext === '.map') {
    rewritten = rewritten.replace(/(["'`])\/(?!\/)(?!autoload_v2)/g, (_m, quote) => {
      return `${quote}${contextPath}/`;
    });
  }

  return rewritten;
}

function walk(dir, rootDir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath, rootDir);
      continue;
    }

    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (!['.html', '.js', '.json', '.css', '.txt', '.xml', '.map'].includes(ext)) {
      continue;
    }

    let content = fs.readFileSync(fullPath, 'utf8');
    const original = content;
    const rewritten = rewriteContent(content, ext);

    if (rewritten !== original) {
      fs.writeFileSync(fullPath, rewritten, 'utf8');
      console.log(`Updated ${path.relative(rootDir, fullPath)}`);
    }
  }
}

if (!fs.existsSync(outDir)) {
  console.error('out directory not found. Run the build first.');
  process.exit(1);
}

fs.rmSync(deployDir, { recursive: true, force: true });
fs.cpSync(outDir, deployDir, { recursive: true });
walk(deployDir, deployDir);
console.log(`Tomcat-ready export written to ${deployDir}`);
