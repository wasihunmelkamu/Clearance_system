import { Admin } from "../models/admin.js";
import { Request} from "../models/clearanceRequest.js";

export const displayRequestByDept=async(req,res)=>{

  try {
    const {dept_id} = await Admin.findForRequest(req.admin.id);
    const request= await Request.findByDeptName(dept_id);
    return res.status(200).json({ request });

} catch (error) {
    res.status(500).json({ message: error.message });
}

}
export const displayAllRequest=async(req,res)=>{
    try {
    const request= await Request.findAll();
    return res.status(200).json({ request });
    
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
    
    }


export const createRequest= async(req,res)=>{

    const{id, dept_id} = req.user
  try {
    const request = await Request.createRequest(id,new Date(),dept_id)
    return res.status(200).json({ request:request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
    
}


export const updateRequestDept=async(req,res)=>{
const {request_id} =req.body
try {
const request = await Request.updateRequestDept(request_id) 
return res.status(200).json({ request });
} catch (error) {
res.status(500).json({ message: error.message });
}

}

export const updateRequestVice=async(req,res)=>{
  const {request_id} =req.body
  try {
  const request=await Request.updateRequestVice(new Date(),request_id) 
  return res.status(200).json({ request });
  } catch (error) {
  res.status(500).json({ message: error.message });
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