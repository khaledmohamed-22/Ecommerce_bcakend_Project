const order=require('../models/order.model')

const httpTextMessages=require('../utils/httpTextMessages')

const CreateOrder=async(req,res)=>{

const orderdetails= req.body

try {
    if (!orderdetails) {
    res.json({status:httpTextMessages.ERROR,message:"FAILD TO Create order please fill the details"})
}else{
    const newOrder=new order({
userInfo:orderdetails.userInfo,
orderItems: orderdetails.orderItems,
status:orderdetails.status,
orderTotalPrice:orderdetails.orderTotalPrice,
paymentMethod:orderdetails.paymentMethod
    })
newOrder.save().then(async()=>{
   return await res.json({status:httpTextMessages.SUCCESS,message:"Order Created Successfully"
    , order:newOrder
   })



})

}
} catch (error) {
   return res.json({status:httpTextMessages.ERROR,message:error.message})
    
}

}



const getAllorders=async(req,res)=>{
    const orders =await order.find({})
    try {
        res.json({status:httpTextMessages.SUCCESS,orders:orders})  
    } catch (error) {
        res.json({status:httpTextMessages.ERROR,message:error.message})  
        
    }
  
}




module.exports={
    CreateOrder,
    getAllorders
}