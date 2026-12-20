const express = require('express');
const authRoutes = require('./auth.routes');
const clientRoutes = require('./client.routes');
const vehicleRoutes = require('./vehicle.routes');
const rentalRoutes = require('./rental.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/clients', clientRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/rentals', rentalRoutes);

module.exports = router;
