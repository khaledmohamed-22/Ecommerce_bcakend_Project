const express = require("express");

const router = express.Router();
const orderController=require('../controllers/orders.controller')
const verfiyToken = require("../utils/verifyToken");
const AllowedTo=require('../middleware/AllowedTo')
const Roles=require('../middleware/Roles')

router
.route('/Orders')
.get(verfiyToken,AllowedTo(Roles.ADMIN),orderController.getAllorders)

router.route('/CreateOrder')
.post(verfiyToken,orderController.CreateOrder)


module.exports=router;