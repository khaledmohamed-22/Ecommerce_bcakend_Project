const express = require("express");
require("dotenv").config({ path: "./utils/.env" });
const app = express();
const mongoose = require("mongoose");
const URL = process.env.DATA_URL;
const authRoute = require("./routes/auth.route");
const productsRoute = require("./routes/products.route");
const usersRoute = require("./routes/users.route");
const orderRoute = require("./routes/orders.route");
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log("lestning port 4000 ");
});

try {
  mongoose.connect(URL).then(() => {
    console.log("Mongo connected successfully ");
  });
} catch (error) {
  console.log(error);
}

app.use("/api/auth", authRoute);
app.use("/api/products", productsRoute);
app.use("/api/users", usersRoute);
app.use("/api/orders", orderRoute);


app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message,
  });
});