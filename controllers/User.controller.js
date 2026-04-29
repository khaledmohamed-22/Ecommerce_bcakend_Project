const user=require('../models/UserModel')
const httpTextMessages=require('../utils/httpTextMessages')

const getAllUsers=async(req,res)=>{

const users=await user.find({})
res.json({status:httpTextMessages.SUCCESS,data:users})

}

const updateUser=async(req,res)=>{
try {
const userid=req.params.id

const updatedUser=await user.findByIdAndUpdate(userid,{...req.body},{new:true})

if (!updatedUser) {
res.status(404).json({status:httpTextMessages.ERROR,message:"User not found" })
    
}
if (updatedUser) {
return res.json({status:httpTextMessages.SUCCESS,user:updatedUser })
    
}
    
} catch (error) {
res.json({status:httpTextMessages.ERROR,message:error.message })
    
}

}

const getuserprofile=async(req,res)=>{

const userid=req.params.id
console.log(userid);

const UserProfile=await user.findById(userid)

if (UserProfile) {
    res.json({starus:httpTextMessages.SUCCESS,Profile:UserProfile})
}
if (!UserProfile) {
    res.json({starus:httpTextMessages.ERROR,message:"Enter valid id"})
    
}
else{
    res.json({starus:httpTextMessages.ERROR,message:"something error"})

}


}



module.exports={
    getAllUsers ,
    updateUser,
getuserprofile



}