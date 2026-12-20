const express = require('express');
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { rentalSchema, rentalUpdateSchema } = require('../schemas/rental.schema');
const controller = require('../controllers/rental.controller');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', auth, controller.getById);
router.post('/', auth, validate(rentalSchema), controller.create);
router.put('/:id', auth, validate(rentalUpdateSchema), controller.update);
router.delete('/:id', auth, controller.remove);

module.exports = router;
