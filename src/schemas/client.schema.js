const { z } = require('zod');

const clientSchema = z.object({
  name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  cpf: z.string().trim().min(11, 'CPF deve ter pelo menos 11 caracteres').max(14),
  email: z.string().trim().email('Email inválido'),
  phone: z.string().trim().min(8, 'Telefone inválido').max(20),
});

const clientUpdateSchema = clientSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'Informe ao menos um campo para atualização',
});

module.exports = { clientSchema, clientUpdateSchema };
