import express from 'express';
import multer from 'multer';
const app = express();
const upload = multer({ storage: multer.memoryStorage() });
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f0f14;color:#fff;font-family:sans-serif}.card{background:#1a1a24;padding:32px;border-radius:20px;text-align:center;width:min(90vw,360px)}h1{margin:0 0 20px}input{width:100%;margin-bottom:16px}button{width:100%;padding:14px;border:0;border-radius:12px;background:#7c5cff;color:#fff;font-size:16px;font-weight:bold}#r{word-break:break-all}a{color:#a78bfa}</style></head><body><div class="card"><h1>📤 Upload</h1><form id="f"><input type="file" name="file" required><button>Upload ke Catbox</button></form><p id="r"></p></div><script>f.onsubmit=async e=>{e.preventDefault();r.textContent='Uploading...';let d=await(await fetch('/upload',{method:'POST',body:new FormData(f)})).json();r.innerHTML=d.url?'<a href="'+d.url+'">'+d.url+'</a>':d.error}</script></body></html>`);
});
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const form = new FormData();
    form.append('reqtype', 'fileupload');
    form.append('userhash', 'f4087fdabcbd80cafc2e6e8de');
    form.append('fileToUpload', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname);
    const r = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: form });
    const url = await r.text();
    if (!url.startsWith('http')) return res.status(500).json({ error: url });
    res.json({ url });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
export default app;
