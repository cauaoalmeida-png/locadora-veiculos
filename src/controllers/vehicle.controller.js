const prisma = require('../config/prisma');

async function list(req, res) {
  const vehicles = await prisma.vehicle.findMany({
    orderBy: { id: 'desc' },
  });

  return res.json(vehicles);
}

async function getById(req, res) {
  const id = Number(req.params.id);
  const vehicle = await prisma.vehicle.findUnique({
    where: { id },
    include: { rentals: true },
  });

  if (!vehicle) {
    return res.status(404).json({ message: 'Veículo não encontrado' });
  }

  return res.json(vehicle);
}

async function create(req, res) {
  const vehicle = await prisma.vehicle.create({ data: req.body });
  return res.status(201).json(vehicle);
}

async function update(req, res) {
  const id = Number(req.params.id);

  const vehicle = await prisma.vehicle.update({
    where: { id },
    data: req.body,
  });

  return res.json(vehicle);
}

async function remove(req, res) {
  const id = Number(req.params.id);

  await prisma.$transaction(async (transaction) => {
    await transaction.rental.deleteMany({ where: { vehicleId: id } });
    await transaction.vehicle.delete({ where: { id } });
  });

  return res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
