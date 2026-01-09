const express = require('express');
const router = express.Router();

let mahasiswa = []; // data sementara (tanpa database dulu)

// CREATE
router.post('/', (req, res) => {
  const data = req.body;
  mahasiswa.push(data);
  res.json({ message: 'Mahasiswa berhasil ditambahkan', data });
});

// READ
router.get('/', (req, res) => {
  res.json(mahasiswa);
});

// UPDATE
router.put('/:nim', (req, res) => {
  const { nim } = req.params;
  mahasiswa = mahasiswa.map(m =>
    m.nim === nim ? req.body : m
  );
  res.json({ message: 'Mahasiswa berhasil diupdate' });
});

// DELETE
router.delete('/:nim', (req, res) => {
  const { nim } = req.params;
  mahasiswa = mahasiswa.filter(m => m.nim !== nim);
  res.json({ message: 'Mahasiswa berhasil dihapus' });
});

module.exports = router;
