import { Request} from "../models/clearanceRequest.js";

export const displayRequestByDept=async(req,res)=>{

try {
const request= await Request.findByDeptName(req.admin.id);
return res.status(200).json({ request });

} catch (error) {
 res.status(500).json({ message: error.message });
}

}
export const displayAllRequest=async(req,res)=>{

    try {
    const request= await Request.findByDeptName();
    return res.status(200).json({ request });
    
    } catch (error) {
     res.status(500).json({ message: error.message });
    }
    
    }


export const createRequest= async(req,res)=>{

  const{dept_id} = req.body
  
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