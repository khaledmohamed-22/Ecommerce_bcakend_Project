const product = require("../models/ProductsModel");
const httpTextMessages=require('../utils/httpTextMessages')

//get all product
const getAllproducts = async (req, res) => {
  const products = await product.find();

  res.json({ status: httpTextMessages.SUCCESS, data: { products } });
};

//add new product

const addProduct = async (req, res) => {
  const productdata = req.body;
  console.log(productdata);
  console.log(productdata.productNumber);
  const oldProductnum = await product.findOne({
    productNumber: productdata.productNumber,
  });
  console.log("the old product", oldProductnum);
  if (oldProductnum) {
    return res.json({
      status: httpTextMessages.ERROR,
      message: "the product is already exsist",
    });
  }
  const newproduct = new product({
    productName: productdata.productName,
    productNumber: productdata.productNumber,
    price: productdata.price,
    AvailableAmount: productdata.AvailableAmount,
  });
  newproduct.save().then(() => {
    res.json({ status: httpTextMessages.SUCCESS, newproduct });
  });
};

const updateProduct = async (req, res) => {
  const id = req.params.id;

  // update product
  const updatedProduct = await product.updateOne(
    { _id: id },
    { $set: { ...req.body } },
  );

  if (!updatedProduct) {
    res.json({ status: httpTextMessages.ERROR, Message: "can not found productID" });
  }
  if (updatedProduct) {
    console.log(updatedProduct);

    return res.json({ status: httpTextMessages.SUCCESS, product: updatedProduct });
  }
};

//getby id
const getProductById = async (req, res) => {
  const id = req.params.id;

  const Product = await product.findById(id);
  console.log(Product);
  res.json({ status: httpTextMessages.SUCCESS, Product });
};
//delete

const deleteProduct = async (req, res) => {
  const id = req.params.id;

  const deletedProduct = await product.findByIdAndDelete(id);

  console.log(deletedProduct);
};

module.exports = {
  getAllproducts,
  addProduct,
  updateProduct,
  getProductById,
  deleteProduct,
};
