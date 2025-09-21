const express = require('express');
const router = express.Router();

const {
  createProduct,
  getProductByUser,
} = require('../controllers/product.controller');

router.post('/', createProduct);
router.get('/:user_Id', getProductByUser);

module.exports = router;
