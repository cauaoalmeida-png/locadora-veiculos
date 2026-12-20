const prisma = require('../config/prisma');

function rentalDays(startDate, endDate) {
  const diffMs = new Date(endDate).getTime() - new Date(startDate).getTime();
  return Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

async function list(req, res) {
  const rentals = await prisma.rental.findMany({
    include: { client: true, vehicle: true },
    orderBy: { id: 'desc' },
  });

  return res.json(rentals);
}

async function getById(req, res) {
  const id = Number(req.params.id);
  const rental = await prisma.rental.findUnique({
    where: { id },
    include: { client: true, vehicle: true },
  });

  if (!rental) {
    return res.status(404).json({ message: 'Locação não encontrada' });
  }

  return res.json(rental);
}

async function create(req, res) {
  const { clientId, vehicleId, startDate, endDate } = req.body;

  const rental = await prisma.$transaction(async (transaction) => {
    const client = await transaction.client.findUnique({ where: { id: Number(clientId) } });
    if (!client) {
      const error = new Error('Cliente não encontrado');
      error.statusCode = 404;
      throw error;
    }

    const vehicle = await transaction.vehicle.findUnique({ where: { id: Number(vehicleId) } });
    if (!vehicle) {
      const error = new Error('Veículo não encontrado');
      error.statusCode = 404;
      throw error;
    }

    if (!vehicle.available) {
      const error = new Error('Veículo indisponível para locação');
      error.statusCode = 409;
      throw error;
    }

    const totalPrice = rentalDays(startDate, endDate) * vehicle.dailyRate;

    const createdRental = await transaction.rental.create({
      data: {
        clientId: Number(clientId),
        vehicleId: Number(vehicleId),
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        totalPrice,
      },
      include: { client: true, vehicle: true },
    });

    await transaction.vehicle.update({
      where: { id: Number(vehicleId) },
      data: { available: false },
    });

    return createdRental;
  });

  return res.status(201).json(rental);
}

async function update(req, res) {
  const id = Number(req.params.id);

  const rental = await prisma.$transaction(async (transaction) => {
    const current = await transaction.rental.findUnique({
      where: { id },
      include: { vehicle: true },
    });

    if (!current) {
      const error = new Error('Locação não encontrada');
      error.statusCode = 404;
      throw error;
    }

    const { status, endDate } = req.body;
    const data = {};

    if (status) data.status = status;
    if (endDate) {
      data.endDate = new Date(endDate);
      data.totalPrice = rentalDays(current.startDate, data.endDate) * current.vehicle.dailyRate;
    }

    if (status === 'COMPLETED' || status === 'CANCELLED') {
      await transaction.vehicle.update({
        where: { id: current.vehicleId },
        data: { available: true },
      });
    }

    return transaction.rental.update({
      where: { id },
      data,
      include: { client: true, vehicle: true },
    });
  });

  return res.json(rental);
}

async function remove(req, res) {
  const id = Number(req.params.id);

  await prisma.$transaction(async (transaction) => {
    const rental = await transaction.rental.findUnique({ where: { id } });
    if (!rental) {
      const error = new Error('Locação não encontrada');
      error.statusCode = 404;
      throw error;
    }

    await transaction.rental.delete({ where: { id } });

    if (rental.status === 'ACTIVE') {
      await transaction.vehicle.update({
        where: { id: rental.vehicleId },
        data: { available: true },
      });
    }
  });

  return res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
