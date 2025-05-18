import { Admin } from "../models/admin.js"; 
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import { validationResult } from "express-validator";
import { User } from "../models/staff.js";

export const login =async(req,res,next)=>{
    console.log(req.body);
    const { username, password } = req.body;
    
    try {
        const admin = await Admin.findByName(username);
        if (!admin) {
            return res.status(401).json({ message: 'Invalid username for admin' });
        }
        
        if(!await bcrypt.compare(password,admin.password)){
            return res.status(401).json({message:"Wrong Password"});
        }
        
        const token = jwt.sign({ id: admin.id, username:admin.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        
        res.cookie('authenticate', token, {
            maxAge: 900000000, 
            httpOnly: true, 
            secure: false, 
            sameSite: 'Lax'
        });
        switch(admin.role){
            case 'HR':
                res.status(200).json({ message: 'HR' });
                break;
            case 'Vice':
                res.status(200).json({ message: 'Vice president' });
                break;
            case 'office':
                res.status(200).json({ message: 'office' });
                break;
            default:
                res.status(403).json({ message: 'forbidden' }); 
          }
        
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const dashboard = (req,res)=>{
    res.status(200).json({admin:req.admin})
}

export const registerAdmin = async (req,res)=>{
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { username,office_name, role,password,staff_id} =req.body;
    const hashsalt = await bcrypt.genSalt(10);
    const hasedpassword = await bcrypt.hash(password,hashsalt);
    await Admin.createAdmin(
        username,office_name, role,staff_id,hasedpassword
    ) ;
res.json("finished successfully");
}

export const department=async(req,res)=>{
    try{
        const depts = await User.staffDept();
        res.json(depts)
    } catch(err){
        res.json({massage:err.message})
    }

}