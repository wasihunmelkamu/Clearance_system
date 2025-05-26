import {User} from '../models/staff.js';
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { validationResult } from 'express-validator';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';


const transporter = nodemailer.createTransport({
    service:'Gmail',
    auth:{user:process.env.AUTH_USER,pass:process.env.AUTH_PASS}
});

dotenv.config();

export const logger= async(req,res)=>{
const saltRounds = 10;

bcrypt.hash('123456', saltRounds, function(err, hash) {
  if (err) throw err;
  console.log('Hashed password:', hash);
});
}

export const login =async(req,res,next)=>{
    console.log(req.body);
    const { email, password } = req.body;
    
    try {
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ message: 'Invalid email' });
        }
        
        if(!await bcrypt.compare(password,user.password)){
            return res.status(401).json({message:"Wrong Password"});
        }
        
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        
        res.cookie('authenticate', token, {
            maxAge: 900000000, 
            httpOnly: true, 
            secure: false, 
            sameSite: 'Lax'
        });
        const logged = await User.logged(user.id);
        if(!logged){
            await User.addlogger(user.id);
        }
        user.role="staff";
        res.json({user:user, logged});
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export function logout(req,res){
    res.ClearCookie('authenticate')
}


export async function forgot_password(req,res){
    const {email} = req.body;
    const user = await User.findByEmail(email);
    if(!user){
        return res.json({message:"Email not Found"});
    } 
    const userToken = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'1h'});
    User.resetpassUser(userToken,user.id);
    const resetLink = `http://localhost:${process.env.PORT}/password_reset?authenticate=${userToken}`;
    try{
        await transporter.sendMail({
            from:process.env.AUTH_USER,
            to:email,
            subject:"Password Reset",
            html:`<p style="display:flex;">click<a href="${resetLink}" style="text-decoration:none;display:flex;width:max-content;padding:8px 13px;border-radius:6px;background-color:orange;">Here</a> to reset your password</p>`
        });
       res.json({message:"reset link sent Successfully"}); 
    }
    catch(err){
        res.json({message:"Server Error"});
    }
    
}

export async function password_reset(req,res){
    const {token, password, confirm_password}=req.body;
    if(!password || !confirm_password){
        return  res.json({message:"fill all the fields "})
    }
    if(password!==confirm_password){
        return res.json({message:" password not match"});
    }

   const userId= jwt.verify(token,process.env.JWT_SECRET); 
   const user = await User.findById(userId.id);
   console.log(user)

    if(!user){
        return res.json({messsage:"Server Error ....please Contact Us"});
    }
    if(user.password_reset !== token){
        return res.json({message:"Server Error 2....please contact us"})
    } 
const hashsalt = await bcrypt.genSalt(10);
const hasedpassword = await bcrypt.hash(password,hashsalt); 
User.updatePass(hasedpassword,userId.id);
User.resetpassUser('',userId.id);
res.json({message:"Done working..."});
}

export const changePass= async(req,res)=>{
    const {oldPassword, newPassword, confirmPassword}=req.body; 
    console.log(req.user);
    const {password} = await User.fetchPassword(req.user.id);
    if(!(await bcrypt.compare(oldPassword,password))){
      return res.json({message:"Wrong old Password"});
    }

    if(newPassword !== confirmPassword){
        return res.json({message:'Password Mismatches'});
    }
       const hashsalt = await bcrypt.genSalt(10);
       const hasedpassword = await bcrypt.hash(newPassword,hashsalt); 
       User.updatePass(hasedpassword,req.user.id);
       res.status(200).json({message:"successfully changed"});
}


export const registerUser = async (req,res)=>{
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const {fname, lname, sname, phone, address, email, is_academic, dept_id} = req.body;
        const photo_url = req.file ? `/uploads/photos/${req.file.filename}` : null;
      
        let password = (`${fname}.${sname}`).toLowerCase();
        const hashsalt = await bcrypt.genSalt(10);
        const hasedpassword = await bcrypt.hash(password,hashsalt);
        await User.createUser(
            fname, sname, lname, email, hasedpassword, phone, address, is_academic, dept_id,photo_url
        ) ;
        res.json("finished successfully");
    } catch(err){
        res.json({message:err.message})
    }
}


export const dashboared= async(req,res)=>{
    res.json(req.user);
}


export const allStaff=async(req,res)=>{
    
    try {
       const staffs=await User.findAll();
       res.status(200).json(staffs)
    } catch (err) {
      res.json({message:err.message})
    }
}

export const StaffDetail=async(req,res)=>{
    
    try {
       const staff = await User.findById(req.params.id);
       res.status(200).json(staff)
    } catch (err) {
      res.json({message:err.message})
    }
}

export const editUser=async(req,res)=>{

const{fname,sname,lname,email,phone,address} =req.body
try {
    const existing = await User.findById(req.params.id);
    if(existing){
        if (req.file && existing.photo_url) {
            const oldPath = path.join('uploads/photos', path.basename(existing.photo_url));
            if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        const photo_url = req.file ? `/uploads/photos/${req.file.filename}` : existing.photo_url;
        const user = await User.editUser(fname,sname,lname,email,phone,address,photo_url,req.params.id) 
        return res.status(200).json({ message:"edited successfully"});
    }
} catch (error) {
res.status(500).json({ message: error.message });
}
}

export const deleteUser = async (req,res) => {
    try {
    const existing = await User.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Staff not found' });

    if (existing.photo_url) {
      const photoPath = path.join('uploads/photos', path.basename(existing.photo_url));
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    }
    await User.deleteUser(req.params.id); 
    return res.status(200).json({ message:"deleted successfully"});

    } catch (error) {
    res.status(500).json({ message: error.message });
    }  
}
// const hashsalt = await bcrypt.genSalt(10);
// const hasedpassword = await bcrypt.hash(password,hashsalt); 
// console.log(hasedpassword);
// console.log(user);