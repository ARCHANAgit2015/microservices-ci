const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('order Service is running');
});

app.listen(3000, () => {
  console.log('order Service running on port 3000');
});
