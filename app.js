const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');
const routes = require('./routes'); // make sure this exists
// const errorHandler = require('./middlewares/errorHandler'); // optional

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

// app.use(errorHandler); // only if defined

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
  });
});

module.exports = app;
