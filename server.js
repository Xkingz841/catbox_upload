import express from 'express';
import multer from 'multer';
import path from 'path';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.get('/', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
});

app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const form = new FormData();
    form.append('reqtype', 'fileupload');
    form.append('fileToUpload', new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname);
    const r = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(25000)
    });
    const link = await r.text();
    res.json({ link });
  } catch (e) {
    res.status(500).json({ link: 'Error bre: ' + e.message });
  }
});

export default app;
