import { pool } from "../utils/db.js";

export const Request = {

   findByDeptName: async (deptId) => {
        
        try{
            const res = await pool.query('SELECT staff.fname as staff_fname, staff.sname as staff_sname, staff.lname as staff_lname  FROM clearance_request join staff on clearance_request.staff_id = staff.id WHERE dept_id = $1 and isapprovedbydept=false', [deptId]);
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },
    findAll: async () => {
        try{
            const res = await pool.query('SELECT * FROM clearance_request where isapprovedbydept = true');
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },

    createRequest:async(staff_id, created_at,dept_id)=>{
       
        try{
        const res = await pool.query(`insert into clearance_request(staff_id, dept_id) values($1,$2)`,[staff_id, dept_id, created_at]);
        }catch(err){
            console.log("error while inserting request...");
        }
    },



    updateRequestVice: async (approved_at,id) => {       
        try{
            const res = await pool.query('update clearance_request set isapprovedbyvice=true,approved_at=$2 WHERE id = $3', [approved_at, id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating request ...");
        }
    },
    
    updateRequestDept: async (id) => {
        
        try{
            const res = await pool.query('update clearance_request set isapprovedbydept=true WHERE id = $1', [id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating request ...");
        }
    },

    deleteRequest: async (id) => {
        try{
            const res = await pool.query('delete from clearance_request WHERE id = $1', [id]);
            res.json({message:"deleted successfully"})
        }
        catch(err){
            console.log("error deleting request ...");
        }
    }
};

