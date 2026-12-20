const express = require('express');
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { vehicleSchema, vehicleUpdateSchema } = require('../schemas/vehicle.schema');
const controller = require('../controllers/vehicle.controller');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', auth, controller.getById);
router.post('/', auth, validate(vehicleSchema), controller.create);
router.put('/:id', auth, validate(vehicleUpdateSchema), controller.update);
router.delete('/:id', auth, controller.remove);

module.exports = router;
