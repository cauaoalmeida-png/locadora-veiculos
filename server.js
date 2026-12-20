require('dotenv').config();

const path = require('path');
const express = require('express');
const routes = require('./src/routes');
const errorHandler = require('./src/middlewares/errorHandler.middleware');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'locadora-g5-chave-local';

const app = express();
const port = Number(process.env.PORT) || 3000;
const rootDir = __dirname;

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  return next();
});

app.use(express.json());
app.use(express.static(rootDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(rootDir, 'locadora-frontend.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(routes);
app.use((req, res) => {
  res.status(404).json({ message: 'Rota não encontrada' });
});
app.use(errorHandler);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`API da locadora rodando na porta ${port}`);
  });
}

module.exports = app;
