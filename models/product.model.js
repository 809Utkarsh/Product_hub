module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Product', {
    name: { type: DataTypes.STRING, allowNull: false },
    brand: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    warrantyPeriod: { type: DataTypes.INTEGER, allowNull: false },
    purchaseDate: { type: DataTypes.DATEONLY, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: true },
  });
};
