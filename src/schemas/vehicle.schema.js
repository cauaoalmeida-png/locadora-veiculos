const { z } = require('zod');

const vehicleSchema = z.object({
  plate: z.string().trim().min(7, 'Placa inválida').max(10),
  brand: z.string().trim().min(2, 'Marca inválida'),
  model: z.string().trim().min(1, 'Modelo obrigatório'),
  year: z.coerce.number().int().min(1900).max(new Date().getFullYear() + 1),
  dailyRate: z.coerce.number().positive('Diária deve ser positiva'),
  available: z.boolean().optional().default(true),
});

const vehicleUpdateSchema = vehicleSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'Informe ao menos um campo para atualização',
});

module.exports = { vehicleSchema, vehicleUpdateSchema };
