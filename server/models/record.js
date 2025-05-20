import { pool } from "../utils/db.js";

export const Record = {

   findByOfficeName: async (adminId) => {
        
        try{
            const res = await pool.query('SELECT cr.*, s.fname,  s.lname,  s.sname FROM credit_record cr join staff s on s.id = cr.staff_id WHERE admin_id = $1', [adminId]);
            return res.rows;
        }
        catch(err){
            console.log("error while fetching data...");
        }
    },
    createRecord:async(itemName,quantity,reason,staff_id,admin_id)=>{
       
        try{
        const res = await pool.query(`insert into credit_record(item_name, quantity, reason, staff_id, admin_id) values($1,$2,$3,$4,$5)`,[itemName,quantity,reason,staff_id,admin_id]);
        }
        catch(err){
            console.log(err);
        }
    },



    updateRecord: async (itemName,quantity,reason,id) => {
        
        try{
            const res = await pool.query('update credit_record set item_name=$1,quantity=$2,reason=$3 WHERE id = $4', [itemName,quantity,reason,id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating record ...");
        }
    },
    
    
    deleteRecord: async (id) => {
        
        try{
            const res = await pool.query('delete from credit_record  WHERE id = $1', [id]);
            res.json({message:"deleted successfully"})
        }
        catch(err){
            console.log("error deleting record ...");
        }
    },
    findIdRecord:async (admin_id,staff_id)=>{
        try{
            const record= await pool.query(`select id,item_name from credit_record where staff_id=$1 and admin_id=$2`,[staff_id,admin_id]);
            return record.rows; 
        }
     catch(err){
       console.log("error deleting record ...");
      }
   },

   findByStaffId: async (staffId,adminId) => {
        
    try{
        const res = await pool.query('SELECT * FROM credit_record WHERE staff_id = $1 and admin_id=$2', [staffId,adminId]);
        return res.rows;
    }
    catch(err){
        console.log("error while fetching data...");
    }
},

   }