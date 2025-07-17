import { Admin } from "../models/admin.js";
import { Record } from "../models/record.js";
import { Status } from "../models/status.js";
import { User } from "../models/staff.js";



export const displayStaff=async(req,res)=>
{
    try {
      const status= await Status.findById(req.user.id);
      const generatedStatus=[]
      for (const item of status) {
        let singleRecord = [];

        if (item.description === "pending") {
            singleRecord = await Record.findByStaffId(item.staff_id, item.admin_id);
        }

        generatedStatus.push({
            officeName: item.office_name,
            status: item.description,
            dsc: singleRecord,
        });
    };
           if(!status) return res.status(200).json({message:"No status found for you yet.."})
        res.json({status:generatedStatus});
      
    } catch (error) {
        res.status(401).json({message:"error while fetching data"})
    }

}

export const displayAll=async(req,res)=>{ 
        try {
            const status= await Status.findByAll();
            if(!status) return res.status(200).json({message:"No status found yet.."});
            const admin = await Admin.adminInfo(req.admin.id);  
            res.json({status:status, admin});
          
        } catch (error) {
            res.status(401).json({message:"error while fetching data"})
            
        }
    
    }

export const createStatus=async(req,res)=>{
    const {staff_id} = req.body;
    const staff= await User.findById(staff_id);
    const admins =  await Admin.findByRole('office');
    let rows=[];
        try {
            const rows = [];

            for (const admin of admins) {
                const isAcademic = staff.is_academic;
                const officeTypeCheck = isAcademic ? admin.office_type !== 'staff_only' : admin.office_type !== 'academic_only';
                            
                if (officeTypeCheck) {
                    const status = (await Record.findIdRecord(admin.id, staff.id)).length ? 'pending' : 'completed';                    
                    const row = [status, staff.id, admin.id];
                    rows.push(row);
                }
            }
            await Status.createStatus(rows);
            res.json({message:"created successfully"})  
        } catch (error) {
            res.status(401).json({message:"error while creating data"})   
        }
    
    }

    export const  updateStatus = async(req,res)=>{
        const {description, staff_id} = req.body;
        try{
            Status.updateStatus(description,staff_id,req.admin.id);
            res.json({messsage:"message sent successfully"});
        }
        catch(err){
            res.json({message:err.message});
        }
    }

    export const deletestatus=async (req,res)=>{
        try{
            const {staffId}= req.body
            Status.deleteStatus(staffId);
            res.json({message:'deleted successfully'})
        }
        catch(err){
            res.json(err.message);
        }
    }

    export const progress = async (req, res)=>{
        try{
         const progresses= await Status.progressStatus(req.user.id)
         let pending=0, complete=0, percentage = 0;
         progresses.forEach((obj)=>{if (obj.description==='pending') pending=pending+1;})
         complete=(progresses.length)-pending;
         percentage=(complete/progresses.length)*100 || 0;
         res.json({
            pendingCount:pending,
            completedCount:complete,
            percentage
         })
        } catch(e){
            res.json(e.message);
        }
    }

    export const displayForIn = async(req, res)=>{
            const response = await Status.findById(req.params.id);      
           const promises = response.map(async (data) => {
        const rec = await Record.findIdRecord(data.admin_id, data.staff_id);
         if (rec.length > 0) {
             data.item_name = rec[0].item_name;
        } else {
            data.item_name = "Nothing";
        }
         return data;
      });
       try {
       const updatedResponse = await Promise.all(promises);
        res.status(200).json({ data: updatedResponse });

        }catch(err){
            res.status(500).json({message:err.message})
        }
    }

        export const displayForInStaff = async(req, res)=>{
            const response = await Status.findById(req.user.id);      
           const promises = response.map(async (data) => {
        const rec = await Record.findIdRecord(data.admin_id, data.staff_id);
         if (rec.length > 0) {
             data.item_name = rec[0].item_name;
        } else {
            data.item_name = "Nothing";
        }
         return data;
      });
       try {
       const updatedResponse = await Promise.all(promises);
        res.status(200).json({ data: updatedResponse });

        }catch(err){
            res.status(500).json({message:err.message})
        }
    }