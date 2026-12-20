const { z } = require('zod');

const rentalSchema = z.object({
  clientId: z.coerce.number().int().positive('Cliente inválido'),
  vehicleId: z.coerce.number().int().positive('Veículo inválido'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
}).refine((data) => data.endDate > data.startDate, {
  message: 'A data final deve ser posterior à data inicial',
  path: ['endDate'],
});

const rentalUpdateSchema = z.object({
  status: z.enum(['ACTIVE', 'COMPLETED', 'CANCELLED']).optional(),
  endDate: z.coerce.date().optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'Informe ao menos um campo para atualização',
});

module.exports = { rentalSchema, rentalUpdateSchema };
