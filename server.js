const express = require('express');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use('/report', express.static(path.join(__dirname, 'playwright-report')));


app.get('/', (req, res) => {
  res.render('index', { reportReady: false, error: null });
});


app.get('/run-tests', (req, res) => {
 exec('npx playwright test', (err, stdout, stderr) => {
  if (err) {
    console.error('Test run error:', stderr);
    return res.render('index', { reportReady: true, error: stderr }); 
  }

  res.render('index', { reportReady: true, error: null });
});
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
