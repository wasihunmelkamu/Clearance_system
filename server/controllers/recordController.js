import { Record } from "../models/record.js";

export const displayRecord=async(req,res)=>{

try {
const record= await Record.findByOfficeName( req.admin.id);
return res.status(200).json({ record });

} catch (error) {
 res.status(500).json({ message: error.message });
}

}


export const createRecord= async(req,res)=>{
  const{item_name,quantity,reason,staff_id} = req.body
  
  try {
    const record= await Record.createRecord(item_name,quantity,reason,staff_id,req.admin.id)
    return res.status(200).json({ record:record });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}


export const updateRecord=async(req,res)=>{
const{item_name,quantity,reason} =req.body
try {
const record=await Record.updateRecord(item_name,quantity,reason,req.params.id) 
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