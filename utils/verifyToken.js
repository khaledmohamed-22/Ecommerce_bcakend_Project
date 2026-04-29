const jwt = require("jsonwebtoken");
require("dotenv").config({ path: "../utils/.env" });
require("dotenv").config();
const httpTextMessages=require('./httpTextMessages')

const KEY=process.env.SECRET_KEY;

const verfiyToken=(req,res,next)=>{
const autheader=req.headers['Authorization'] || req.headers['authorization'];

if (!autheader) {
 return  res.json({status:httpTextMessages.FAIL,message:"you not have a permission"})

}
const token=autheader.split(' ')[1];

try {
     const decoded=jwt.verify(token,KEY)

const { iat, exp, ...currentUser } = decoded;
req.currentUser = currentUser;

next();
} catch (error) {
return res.json({ status: httpTextMessages.FAIL, message: " token expired" });
}




}
module.exports=verfiyToken;