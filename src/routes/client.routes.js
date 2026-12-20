const express = require('express');
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { clientSchema, clientUpdateSchema } = require('../schemas/client.schema');
const controller = require('../controllers/client.controller');

const router = express.Router();

router.get('/', controller.list);
router.get('/:id', auth, controller.getById);
router.post('/', auth, validate(clientSchema), controller.create);
router.put('/:id', auth, validate(clientUpdateSchema), controller.update);
router.delete('/:id', auth, controller.remove);

module.exports = router;
