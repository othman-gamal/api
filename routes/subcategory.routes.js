const express = require("express");
const {
  createSubCategory,
  getSubCategories,
  getSubCategory,
  updateSubCategory,
  deleteSubCategory,
  getSubCategoriesByCategory,
} = require("../controllers/subcategory.controller");

const router = express.Router();

router.post("/", createSubCategory);
router.get("/", getSubCategories);
router.get("/:id", getSubCategory);
router.put("/:id", updateSubCategory);
router.delete("/:id", deleteSubCategory);

// Get all sub-categories under one category
router.get("/category/:categoryId", getSubCategoriesByCategory);

module.exports = router;
