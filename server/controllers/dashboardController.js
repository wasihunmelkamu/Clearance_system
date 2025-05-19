import { Request } from "../models/clearanceRequest.js";
import { User } from "../models/staff.js";


export const department=async(req,res)=>{
    try{
        const depts = await User.staffDept();
        res.json(depts)
    } catch(err){
        res.json({massage:err.message})
    }

}

export const request=async(req, res)=>{
    try{
        const request = await Request.findAll();
        res.json(request); 
    } catch(er){
        res.json({message:err.message});
    }
}

