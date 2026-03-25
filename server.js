const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes (optional if using static, but useful for control)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/debug', (req, res) => {
  console.log('--- REQUEST OBJECT ---');
  console.log('Method:', req.method);
  console.log('URL:', req.url);
  console.log('Headers:', req.headers);
  console.log('Query Params:', req.query);
  console.log('Route Params:', req.params);

  console.log('--- RESPONSE OBJECT ---');
  console.log('Status Code:', res.statusCode);


  
  res.json("hello");
  console.log({req,res});
  return res;
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
