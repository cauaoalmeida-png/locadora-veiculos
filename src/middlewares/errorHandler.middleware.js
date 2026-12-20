function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error && error.statusCode) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  if (error && error.code === 'P2002') {
    return res.status(409).json({ message: 'Já existe um registro com esse valor' });
  }

  if (error && error.code === 'P2025') {
    return res.status(404).json({ message: 'Registro não encontrado' });
  }

  console.error(error);
  return res.status(500).json({ message: 'Erro interno do servidor' });
}

module.exports = errorHandler;
