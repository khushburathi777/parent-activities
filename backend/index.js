require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// M1 test route
app.get('/api/ping', (req, res) => {
  res.json('pong');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
