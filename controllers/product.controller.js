const {
  createProduct: createProductService,
  getProductsByUser,
} = require('../services/product.service');

async function createProduct(req, res, next) {
  try {
    const product = await createProductService(req.body);
    res.status(201).json(product);
  } catch (error) {
    console.error('Sequelize Error:', error);
    next(error);
  }
}

async function getProductByUser(req, res, next) {
  try {
    const userId = req.params.user_Id;
    const products = await getProductsByUser(userId);
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProduct,
  getProductByUser,
};
