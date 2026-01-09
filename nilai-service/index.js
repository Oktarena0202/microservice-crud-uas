const express = require('express');
const app = express();

app.use(express.json());

const nilaiRoutes = require('./routes/nilai');
app.use('/nilai', nilaiRoutes);

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Nilai Service running on port ${PORT}`);
});
