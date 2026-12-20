require('dotenv').config();
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');

const databaseUrl = new URL(process.env.DATABASE_URL);
const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: decodeURIComponent(databaseUrl.username),
  password: decodeURIComponent(databaseUrl.password),
  database: decodeURIComponent(databaseUrl.pathname.slice(1)),
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

const daysFromNow = (days) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
};

async function upsertRental({ clientId, vehicleId, startDate, endDate, status, totalPrice }) {
  const existing = await prisma.rental.findFirst({
    where: { clientId, vehicleId, startDate },
  });

  if (existing) return existing;
  return prisma.rental.create({
    data: { clientId, vehicleId, startDate, endDate, status, totalPrice },
  });
}

async function main() {
  const password = await bcrypt.hash('123456', 10);
  await prisma.user.upsert({
    where: { email: 'admin@locadora.local' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@locadora.local',
      password,
      role: 'ADMIN',
    },
  });

  const clientAna = await prisma.client.upsert({
    where: { cpf: '12345678901' },
    update: {},
    create: {
      name: 'Ana Souza',
      cpf: '12345678901',
      email: 'ana.souza@email.com',
      phone: '(11) 99999-1111',
    },
  });
  const clientBruno = await prisma.client.upsert({
    where: { cpf: '98765432100' },
    update: {},
    create: {
      name: 'Bruno Lima',
      cpf: '98765432100',
      email: 'bruno.lima@email.com',
      phone: '(11) 98888-2222',
    },
  });

  const vehicleCorolla = await prisma.vehicle.upsert({
    where: { plate: 'ABC1D23' },
    update: {},
    create: { plate: 'ABC1D23', brand: 'Toyota', model: 'Corolla', year: 2024, dailyRate: 180, available: false },
  });
  const vehicleOnix = await prisma.vehicle.upsert({
    where: { plate: 'DEF4G56' },
    update: {},
    create: { plate: 'DEF4G56', brand: 'Chevrolet', model: 'Onix', year: 2023, dailyRate: 120, available: true },
  });
  const vehicleCompass = await prisma.vehicle.upsert({
    where: { plate: 'GHI7J89' },
    update: {},
    create: { plate: 'GHI7J89', brand: 'Jeep', model: 'Compass', year: 2025, dailyRate: 240, available: true },
  });

  await upsertRental({
    clientId: clientAna.id,
    vehicleId: vehicleCorolla.id,
    startDate: daysFromNow(-2),
    endDate: daysFromNow(5),
    status: 'ACTIVE',
    totalPrice: 1260,
  });
  await upsertRental({
    clientId: clientBruno.id,
    vehicleId: vehicleOnix.id,
    startDate: daysFromNow(-20),
    endDate: daysFromNow(-15),
    status: 'COMPLETED',
    totalPrice: 600,
  });
  await upsertRental({
    clientId: clientAna.id,
    vehicleId: vehicleCompass.id,
    startDate: daysFromNow(-35),
    endDate: daysFromNow(-30),
    status: 'CANCELLED',
    totalPrice: 1200,
  });

  await prisma.vehicle.update({ where: { id: vehicleCorolla.id }, data: { available: false } });
  await prisma.vehicle.update({ where: { id: vehicleOnix.id }, data: { available: true } });
  await prisma.vehicle.update({ where: { id: vehicleCompass.id }, data: { available: true } });
  console.log('Dados iniciais criados: operador, clientes, veículos e locações.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
