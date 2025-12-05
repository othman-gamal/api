const express = require("express");
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  getByCategory,
  getBySubCategory,
} = require("../controllers/product.controller");

const router = express.Router();

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

// Get products by category
router.get("/category/:categoryId", getByCategory);

// Get products by subcategory
router.get("/subcategory/:subcatId", getBySubCategory);

module.exports = router;
