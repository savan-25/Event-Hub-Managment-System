const express = require('express');
const jwt = require('jsonwebtoken');
const Admin = require('../models/admin');
const router = express.Router();
const SECRETE_KEY = "savan@25";
// Admin login route
router.post('/login',async(req,res) =>
{
   const { username,password} = req.body;
    
   const user = await Admin.findOne(({ username,password }));

   if(! user ||user.password != password)
   {
      return res.status(401).json({message:'Invalid Creditionals'});
   }
   const token = jwt.sign({userId:user._id,email:user.email,role:user.role},SECRETE_KEY,{expiresIn:'1h'});

   res.json({token,
      role:user.role,
      message:"Login Successful"
   })
})

module.exports = router; 