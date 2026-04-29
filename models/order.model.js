 const mongoose = require("mongoose");

const validator = require("validator");
const Role=require('../middleware/System.roles');
const product = require("./ProductsModel");


const orderSchema= new mongoose.Schema({


userInfo:[{
Name:{
    type:String
},
Email:{
    type:String,
validate: [validator.isEmail, "Enter valid Email"],
}

}],
orderItems:[{
product:{
type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
},
productName:{
    type:String
},
productPrice:{
    type:Number,
    required:true
},
quantities:{
    type:Number,
    default:1
},

}],


status:{
    type:String,
     enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending",
},
paymentMethod: {
    type: String,
    enum: ["cash", "card"],
    default: "cash",

  },orderTotalPrice:{
    type:Number,
    required:true,
},



})

const order=mongoose.model("order",orderSchema)

module.exports=order;