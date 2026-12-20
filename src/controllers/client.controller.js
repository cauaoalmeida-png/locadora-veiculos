const prisma = require('../config/prisma');

async function list(req, res) {
  const clients = await prisma.client.findMany({
    orderBy: { id: 'desc' },
  });

  return res.json(clients);
}

async function getById(req, res) {
  const id = Number(req.params.id);
  const client = await prisma.client.findUnique({
    where: { id },
    include: { rentals: true },
  });

  if (!client) {
    return res.status(404).json({ message: 'Cliente não encontrado' });
  }

  return res.json(client);
}

async function create(req, res) {
  const client = await prisma.client.create({ data: req.body });
  return res.status(201).json(client);
}

async function update(req, res) {
  const id = Number(req.params.id);

  const client = await prisma.client.update({
    where: { id },
    data: req.body,
  });

  return res.json(client);
}

async function remove(req, res) {
  const id = Number(req.params.id);

  await prisma.$transaction(async (transaction) => {
    await transaction.rental.deleteMany({ where: { clientId: id } });
    await transaction.client.delete({ where: { id } });
  });

  return res.status(204).send();
}

module.exports = { list, getById, create, update, remove };
