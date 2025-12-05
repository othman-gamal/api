const SubCategory = require("../models/SubCategory");
const Category = require("../models/Category");

// Create sub-category
exports.createSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;

    if (!name || !category) {
      return res
        .status(400)
        .json({ message: "Name and category are required" });
    }

    const catExists = await Category.findById(category);
    if (!catExists)
      return res.status(404).json({ message: "Category not found" });

    const exists = await SubCategory.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "SubCategory already exists" });
    }

    const subcategory = await SubCategory.create({ name, category });

    res.status(201).json({ message: "SubCategory created", subcategory });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all sub-categories
exports.getSubCategories = async (req, res) => {
  try {
    const subcategories = await SubCategory.find().populate("category");
    res.status(200).json(subcategories);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get one
exports.getSubCategory = async (req, res) => {
  try {
    const subcategory = await SubCategory.findById(req.params.id).populate(
      "category"
    );
    if (!subcategory)
      return res.status(404).json({ message: "SubCategory not found" });

    res.status(200).json(subcategory);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update
exports.updateSubCategory = async (req, res) => {
  try {
    const subcategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!subcategory)
      return res.status(404).json({ message: "SubCategory not found" });

    res.status(200).json({ message: "Updated", subcategory });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete
exports.deleteSubCategory = async (req, res) => {
  try {
    const subcategory = await SubCategory.findByIdAndDelete(req.params.id);

    if (!subcategory)
      return res.status(404).json({ message: "SubCategory not found" });

    res.status(200).json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all sub-categories for one category
exports.getSubCategoriesByCategory = async (req, res) => {
  try {
    const subcategories = await SubCategory.find({
      category: req.params.categoryId,
    });
    res.status(200).json(subcategories);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
