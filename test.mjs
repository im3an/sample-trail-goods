// The shop's own test: every page has a title, a heading and only links that lead somewhere.
import fs from 'node:fs'; import path from 'node:path'
const pages = fs.readdirSync('.', { recursive: true }).filter((f) => f.endsWith('.html')); let bad = 0
for (const f of pages) { const t = fs.readFileSync(f, 'utf8'); if (!/<title>.+<\/title>/.test(t) || !/<h1>.+<\/h1>/.test(t)) { bad++; console.log('no title or heading', f) }
  for (const [, to] of t.matchAll(/(?:href|src)="([^"#]+)"/g)) { const at = path.join(path.dirname(f), to, to.endsWith('/') ? 'index.html' : ''); if (!fs.existsSync(at)) { bad++; console.log('leads nowhere', f, to) } } }
console.log(pages.length + ' pages, ' + bad + ' problems'); process.exit(bad || !pages.length ? 1 : 0)
