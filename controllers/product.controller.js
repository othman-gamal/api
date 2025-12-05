const Product = require("../models/Product");
const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");

// Create product
exports.createProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      category,
      subcategory,
      brand,
      stock,
      images,
    } = req.body;

    if (!title || !description || !price || !category || !subcategory) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check category
    const cat = await Category.findById(category);
    if (!cat) return res.status(404).json({ message: "Category not found" });

    // Check subcategory
    const sub = await SubCategory.findById(subcategory);
    if (!sub) return res.status(404).json({ message: "SubCategory not found" });

    const product = await Product.create({
      title,
      description,
      price,
      category,
      subcategory,
      brand,
      stock,
      images,
    });

    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category")
      .populate("subcategory");

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Get single product
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category")
      .populate("subcategory");

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("category")
      .populate("subcategory");

    if (!updated) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Updated", updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const removed = await Product.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Get products by category
exports.getByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.categoryId });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

// Get products by subcategory
exports.getBySubCategory = async (req, res) => {
  try {
    const products = await Product.find({ subcategory: req.params.subcatId });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};
