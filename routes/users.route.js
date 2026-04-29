
const express=require('express')
const app = express();
const router=express.Router();
const verfiyToken = require("../utils/verifyToken");
const Roles=require('../middleware/Roles')

const userController=require('../controllers/User.controller')
const AllowedTo=require('../middleware/AllowedTo')

router.
route('/Allusers')
.get(verfiyToken,AllowedTo(Roles.ADMIN),userController.getAllUsers)

router.
route('/updateuser/:id')
.put(userController.updateUser)
router.route('/UserProfile/:id')
.get(userController.getuserprofile)
module.exports=router;