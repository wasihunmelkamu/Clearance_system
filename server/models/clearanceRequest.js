import { pool } from "../utils/db.js";

export const Request = {

   findByDeptName: async (deptId) => {
        
        try{
            const res = await pool.query('SELECT * FROM clearance_request WHERE dept_id = $1', [deptId]);
            return res.rows;
        }
        catch(err){
            console.log("error while fetching data...");
        }
    },
    findAll: async () => {
        
        try{
            const res = await pool.query('SELECT * FROM clearance_request');
            return res.rows;
        }
        catch(err){
            console.log("error while fetching data...");
        }
    },

    createRequest:async(staff_id,admin_id,dept_id)=>{
       
        try{
        const res = await pool.query(`insert into clearance_request(staff_id, admin_id,dept_id) values($1,$2,$3,$4)`,[staff_id,admin_id,dept_id]);
        }
        catch(err){
            console.log("error while inserting request...");
        }
    },



    updateRequest: async (isapprovedbydep,isapprovedbyvice,approved_at) => {
        
        try{
            const res = await pool.query('update clearance_request set isapprovedbydep=$1,isapprovedbyvice=$2,approved_at=$3 WHERE id = $4', [isapprovedbydep,isapprovedbyvice,approved_at]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating request ...");
        }
    },
    
    
    deleteRequest: async (id) => {
        
        try{
            const res = await pool.query('delete from clearance_request  WHERE id = $1', [id]);
            res.json({message:"deleted successfully"})
        }
        catch(err){
            console.log("error deleting request ...");
        }
    },
};

