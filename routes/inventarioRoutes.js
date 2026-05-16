const express = require('express');
const router = express.Router();
const inventarioController = require('../controllers/inventarioController');

router.post('/', inventarioController.crearMedicamento);
router.get('/', inventarioController.obtenerMedicamentos);
router.put('/:id', inventarioController.actualizarMedicamento);
router.delete('/:id', inventarioController.eliminarMedicamento);

module.exports = router;