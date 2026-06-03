const express = require('express');
const cors = require('cors');
const filesController = require('./controllers/files.controller');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Rutas
app.get('/files/data', filesController.getFilesDataEndpoint);
app.get('/files/list', filesController.getFilesListEndpoint); // Punto opcional

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;