import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(express.static('public'));

app.post('/upload', upload.single('file'), async (req, res) => {
  const form = new FormData();
  form.append('reqtype', 'fileupload');
  form.append('fileToUpload', new Blob([req.file.buffer]), req.file.originalname);

  const r = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: form });
  const link = await r.text();
  res.json({ link });
});

app.listen(process.env.PORT || 3000);
