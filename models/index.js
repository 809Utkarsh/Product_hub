const { Sequelize } = require('sequelize');
const dbConfig = require('../config/config').development;

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: (msg) => {
      if (msg.includes('Error')) console.error(msg);
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  }
);

sequelize
  .authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch((error) => {
    console.error('Unable to connect to the database:');
    console.error(error.name);
    console.error(error.message);
    console.error(error.stack);
  });

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = require('./user.model')(sequelize, Sequelize.DataTypes);
db.Product = require('./product.model')(sequelize, Sequelize.DataTypes);

db.User.hasMany(db.Product, { foreignKey: 'userId' });
db.Product.belongsTo(db.User, { foreignKey: 'userId' });

module.exports = db;
