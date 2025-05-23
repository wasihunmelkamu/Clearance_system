import { validationResult } from "express-validator";
import { Admin } from "../models/admin.js";
import { Request} from "../models/clearanceRequest.js";
import { clearedStaff } from "../models/clearedStaff.js";

export const displayRequestByDept = async(req,res)=>{

  try {
    const {dept_id} = await Admin.findForRequest(req.admin.id);
    const request= await Request.findByDept(dept_id);
    return res.status(200).json(request);

} catch (error) {
    res.status(500).json({ message: error.message });
}

}

    export const displayRequestVice=async(req,res)=>{
    try {
    const request= await Request.findForVice();
    return res.status(200).json({ request });
    
    } catch (error) {clearedStaff
    res.status(500).json({ message: error.message });
    }
    
    }

    export const displayRequestHR=async(req,res)=>{
    try {
      const request= await Request.findForHR();
      return res.status(200).json({ request });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
    }

export const createRequest= async(req,res)=>{
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
  }
    const{id, dept_id} = req.user
    const {position,universityCommittees,committees,unfinishedWork,reason, other_comment} = req.body 
    const committee = Object.entries(committees)
  .filter(([key, value]) => value === true)
  .map(([key]) => key)
  .join(', ');
  try {
    const request = await Request.createRequest(id,new Date(),dept_id,position,committee,universityCommittees,unfinishedWork,reason, other_comment)
    return res.status(200).json({ message:"successfull" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}


export const updateRequestDept=async(req,res)=>{
const {staff_id} =req.body
const other_comment=null
try {
const request = await Request.updateRequestDept(staff_id, other_comment); 
return res.status(200).json({ request });
} catch (error) {
res.status(500).json({ message: error.message });
}

}

export const updateRequestVice=async(req,res)=>{
  const {staff_id} =req.body
  try {
  const request=await Request.updateRequestVice(new Date(),staff_id) 
  return res.status(200).json({ request });
  } catch (error) {
  res.status(500).json({ message: error.message });
  }
  }

  export const rejectRequest = async(req,res)=>{
    try{
      const {staff_id} = req.body;
      Request.deleteRequest(staff_id); 
      return res.status(500).json({message:"successfully deleted"});
    } catch(err){
      res.json({message:err.message})
    }

  }

// export const deleteRequest=async(req,res)=>{
    
//     try {

//     const record=await Record.deleteRecord(req.params.id) 
//     return res.status(200).json({ message:"deleted successfully"});

//     } catch (error) {
//     res.status(500).json({ message: error.message });
//     }
    
//     }