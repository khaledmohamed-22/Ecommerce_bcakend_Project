const express = require("express");
const app = express();
const router = express.Router();
const productscontroller = require("../controllers/Products.controller");
const verfiyToken = require("../utils/verifyToken");
router
  .route("/Allproducts")
  .get(verfiyToken, productscontroller.getAllproducts);

router.route("/addproduct").post(productscontroller.addProduct);

router.route("/updateproduct/:id").put(productscontroller.updateProduct);
router
  .route("/getProduct/:id")
  .get(verfiyToken, productscontroller.getProductById);

router.route("/delete").delete(verfiyToken, productscontroller.deleteProduct);
module.exports = router;
