const express = require('express');
const app = express();

app.use(express.json());

const mahasiswaRoutes = require('./routes/mahasiswa');
app.use('/mahasiswa', mahasiswaRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Mahasiswa Service running on port ${PORT}`);
});
