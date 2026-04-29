const mongoose = require("mongoose");

const productsSchema = new mongoose.Schema({
  productName: {
    type: String,
  },
  productNumber: {
    type: String,
    
  },
  price: {
    type: String,
    required: true,
  },
  AvailableAmount: {
    type: String,
  },
});

const product = mongoose.model("product", productsSchema);

module.exports = product;
