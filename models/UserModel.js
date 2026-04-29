const mongoose = require("mongoose");

const validator = require("validator");
const Role=require('../middleware/System.roles')
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  Email: {
    type: String,
   
    unique: true,
    validate: [validator.isEmail, "Enter valid Email"],
  },
  password: {
    type: String,
   
  },
  role: {
    type: String,
    enum:[Role.USER,Role.ADMIN],
    default:Role.USER,
    
  },
  token: {
    type: String,
  },
  avatar:{
type:String,
default: 'uploads/profile.jpg'

  }
});
const user=mongoose.model("user", userSchema);


module.exports =user;