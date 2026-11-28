import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, normalize, join } from 'node:path';
const ROOT = 'C:/Users/Skate/Documents/ACS-Website';
const TYPES = { '.html':'text/html', '.json':'application/json', '.sdf':'chemical/x-mdl-sdfile',
                '.png':'image/png', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.js':'text/javascript', '.css':'text/css' };
createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const safe = normalize(p).split(/[\/]+/).filter(seg => seg && seg !== '..');
  const file = join(ROOT, ...safe);
  try {
    const buf = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(buf);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(8777, () => console.log('serving ACS-Website on http://localhost:8777'));
