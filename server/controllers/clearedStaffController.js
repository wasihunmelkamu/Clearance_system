import { validationResult } from "express-validator";
import { clearedStaff } from "../models/clearedStaff.js";
import { User } from "../models/staff.js";

export const displayCleared =async (req,res)=>{
    try{
        const allcleared = await clearedStaff.findAllCleared();
        res.json({message:allcleared});
    } catch(err){
        res.json({message:"error displaying the cleared staffs"})
    }
}

export const InfoCleared= async (req,res)=>{
    try{
        const cleared_info = await clearedStaff.getInfocleared(req.params.id);
        res.json({message:cleared_info});
    } catch(err){
        res.json({message:"error displaying the information about cleared staff"})
    }  
}

export const insertCleared = async (req,res)=>{
    try{
         const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
       const {id, fname, sname,lname,position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary} = req.body;
           await clearedStaff.createCleared(
            fname, sname,lname,position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary  
           ) ; 
      await User.deleteUser(req.body.id);

       res.json({message:"data is registered successfully"});
    } catch(err){
        res.json({message:"error displaying the information about cleared staff"})
    }   
}

export const updateCleared = async (req,res)=>{
    try{
         const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
       const {fname, sname,lname,position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary} = req.body;
           await clearedStaff.updateCleared(
            position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary, req.params.id 
           ) ; 

       res.json({message:"data is updated successfully"});
    } catch(err){
        res.json({message:"error displaying the information about cleared staff"})
    }   
}