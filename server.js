const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/cek', async (req, res) => {
  let url = req.body.url;

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  try {
    const response = await fetch(url);
    const headers = {};

    response.headers.forEach((value, key) => {
      headers[key.toLowerCase()] = value;
    });

    res.json({
      url: url,
      status: response.status,
      headers: headers
    });
  } catch (err) {
    res.json({ error: 'Gagal buka URL.' });
  }
});

app.listen(3000, () => {
  console.log('Jalan di http://localhost:3000');
});