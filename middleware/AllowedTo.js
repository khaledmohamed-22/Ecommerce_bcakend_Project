

const Roles=require('./System.roles')
const user=require('../controllers/User.controller')
module.exports=(...roles)=>{

return (req,res,next)=>{

console.log(req.currentUser);


if (!roles.includes(req.currentUser.role) ) {
    res.status(401).json({status:"FAILD",message:"not allowed for this role"})
}else{
    next();
}




}


}