let nilai = [];

function createNilai(req, res) {
  nilai.push(req.body);
  res.json({
    message: 'Nilai berhasil ditambahkan',
    data: req.body
  });
}

function getNilai(req, res) {
  res.json(nilai);
}

function updateNilai(req, res) {
  const { id } = req.params;
  let ditemukan = false;

  nilai = nilai.map(n => {
    if (n && n.id === id) {
      ditemukan = true;
      return req.body;
    }
    return n;
  });

  if (!ditemukan) {
    return res.status(404).json({
      message: 'Data nilai dengan id tersebut tidak ditemukan'
    });
  }

  res.json({ message: 'Nilai berhasil diupdate' });
}

function deleteNilai(req, res) {
  const { id } = req.params;
  nilai = nilai.filter(n => n && n.id !== id);
  res.json({ message: 'Nilai berhasil dihapus' });
}

module.exports = {
  createNilai,
  getNilai,
  updateNilai,
  deleteNilai
};
