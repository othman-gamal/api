const express = require("express");
const router = express.Router();
const {
  addAddress,
  getAddresses,
  deleteAddress,
} = require("../controllers/address.controller");
const { protect } = require("../middlewares/auth.middleware");

// All routes require login
router.post("/", protect, addAddress);
router.get("/", protect, getAddresses);
router.delete("/:id", protect, deleteAddress);

module.exports = router;
