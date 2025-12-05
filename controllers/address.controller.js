const Address = require("../models/address.model");

// Add address
exports.addAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const addressData = { ...req.body, user: userId };
    const address = await Address.create(addressData);
    res.status(201).json(address);
  } catch (err) {
    console.log("❌ ADD ADDRESS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all addresses for user
exports.getAddresses = async (req, res) => {
  try {
    const userId = req.user.id;
    const addresses = await Address.find({ user: userId });
    res.status(200).json(addresses);
  } catch (err) {
    console.log("❌ GET ADDRESSES ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete address
exports.deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    await Address.findByIdAndDelete(id);
    res.status(200).json({ message: "Address deleted" });
  } catch (err) {
    console.log("❌ DELETE ADDRESS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
