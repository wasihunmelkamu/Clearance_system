import { Admin } from "../models/admin.js";
import { Record } from "../models/record.js";
import { User } from "../models/staff.js";

export const displayRecord=async(req,res)=>{

try {
const record= await Record.findByOfficeName( req.admin.id);
const admin = await Admin.adminInfo(req.admin.id);  
return res.status(200).json({ record ,admin});

} catch (error) {
 res.status(500).json({ message: error.message });
}

}


export const createRecord= async(req,res)=>{
  const{itemName,quantity,reason,idNumber} = req.body
  
  try {
    if(idNumber.length!=7 || !idNumber.includes('ETS')){
      return res.status(400).json({message:"Invalid ID Number"})
    }
    const staff = await User.findByIdNum(idNumber); 
    const record= await Record.createRecord(itemName,quantity,reason,staff.id,req.admin.id)
    return res.status(200).json({ message:"successfully created" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}


export const updateRecord=async(req,res)=>{
const{itemName,quantity,reason} =req.body
try {
const record=await Record.updateRecord(itemName,quantity,reason,req.params.id) 
return res.status(200).json({ record:record });
} catch (error) {
res.status(500).json({ message: error.message });
}

}


export const deleteRecord=async(req,res)=>{
    
    try {

    const record=await Record.deleteRecord(req.params.id) 
    return res.status(200).json({ message:"deleted successfully"});

    } catch (error) {
    res.status(500).json({ message: error.message });
    }
    
    }