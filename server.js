import express from 'express';
import multer from 'multer';
const app = express();
const upload = multer({ storage: multer.memoryStorage() });
app.get('/', (req, res) => {
  res.send(`<form id="f"><input type="file" name="file"><button>Upload</button></form><p id="r"></p><script>f.onsubmit=async e=>{e.preventDefault();r.textContent='Uploading...';let d=await(await fetch('/upload',{method:'POST',body:new FormData(f)})).json();r.innerHTML=d.url?'<a href="'+d.url+'">'+d.url+'</a>':d.error}</script>`);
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
