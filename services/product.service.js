const { Product } = require('../models');

async function createProduct(data) {
  return await Product.create(data);
}

async function getProductsByUser(userId) {
  return await Product.findAll({ where: { userId } });
}

module.exports = {
  createProduct,
  getProductsByUser,
};
