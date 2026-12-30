const express = require('express');
const multer = require('multer');
const app = express();
const upload = multer({ storage: multer.memoryStorage() });
app.use(express.static('public'));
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
module.exports = app;
