const express = require('express');
const router = express.Router();
const controller = require('../controllers/nilaiController');

router.post('/', controller.createNilai);
router.get('/', controller.getNilai);
router.put('/:id', controller.updateNilai);
router.delete('/:id', controller.deleteNilai);

module.exports = router;
