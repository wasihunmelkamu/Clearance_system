import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/staff.js';
import { Admin } from '../models/admin.js';

dotenv.config();

export const authStaff = async (req,res,next)=>{

  try{
  const cookie = req.cookies.authenticate;
  if(!cookie){
    return res.json({message:"unAuthenticated"});
  }
  const value = jwt.verify(cookie,process.env.JWT_SECRET); 
  console.log(cookie);
const user = await User.findById(value.id) 
if(!user){
    return res.json({message:"server error try again later"});
  };
  req.user=user;
  next();
}
catch(err){
  res.json({message:err.message})
}
}

export const authAdmin= async (req,res,next )=>{
  
  try{
    const cookie = req.cookies.authenticate;
    if(!cookie){
      return res.json({message:"unAuthenticated"});
    }
    const value = jwt.verify(cookie,process.env.JWT_SECRET); 
    if(!value.username){
      return res.json({message:"Not admin 2...redirecting"})
    }
  const admin = await Admin.findByName(value.username); 
  if(!admin){
      return res.json({message:"Not admin...redirecting"});
    };
    req.admin=admin;
    next();
  }
  catch(err){
    res.json({message:err.message})
  }
}
