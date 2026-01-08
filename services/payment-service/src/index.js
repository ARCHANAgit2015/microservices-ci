const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('payment Service is running');
});

app.listen(3000, () => {
  console.log('payment Service running on port 3000');
});
