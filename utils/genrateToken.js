const jwt = require("jsonwebtoken");
require("dotenv").config({ path: "../utils/.env" });

const KEY=process.env.SECRET_KEY;


const generaTetoken=(payload)=>{
const token=jwt.sign(payload,KEY,{expiresIn:'10m'})
    return token;
}
module.exports=generaTetoken;