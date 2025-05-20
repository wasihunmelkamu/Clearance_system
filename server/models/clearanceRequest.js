import { pool } from "../utils/db.js";

export const Request = {

   findByDept: async (deptId) => {
        
        try{
            const res = await pool.query('SELECT cr.staff_id as staff_id, s.fname as staff_fname, s.sname as staff_sname, s.lname as staff_lname, s.email, cr.current_position, cr.unfinished_projects, cr.reason, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id WHERE dept_id = $1 and isapprovedbydept=false', [deptId]);
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },
    findForVice: async () => {
        try{
            const res = await pool.query('SELECT cr.staff_id as staff_id, s.fname as staff_fname, s.sname as staff_sname, s.lname as staff_lname, s.email, cr.current_position, cr.unfinished_projects, cr.reason, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbyvice=false');
            return res.rows;
        } catch(err){
            console.log(err);
        }
    },
    
    findAll: async () => {
        try{
            const res = await pool.query('SELECT staff.id as staff_id,staff.fname as staff_fname, staff.sname as staff_sname, staff.lname as staff_lname, staff.email, staff.current_position, staff.unfinished_projects, staff.reason, staff.created_at  FROM clearance_request join staff on clearance_request.staff_id = staff.id where isapprovedbyvice=true');
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },
    findForHR: async () => {
        try{
            const res = await pool.query('SELECT cr.staff_id as staff_id, s.fname as staff_fname, s.sname as staff_sname, s.lname as staff_lname, s.email, cr.current_position, cr.unfinished_projects, cr.reason, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbyHR=false');
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },


    createRequest:async(staff_id, created_at,dept_id,current_position,committee_involved=null,out_committee_involved=null,unfinished_project=null,reason, other_comment=null)=>{
       
        try{
        const res = await pool.query(`insert into clearance_request(staff_id,dept_id, created_at, current_position,commitee_involved,out_committee_involved,unfinished_projects,reason, other_comments) values($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[staff_id, dept_id, created_at, current_position, committee_involved, out_committee_involved, unfinished_project, reason, other_comment]);
        }catch(err){
            console.log(err);
        }
    },



    updateRequestVice: async (approved_at,id) => {       
        try{
            const res = await pool.query('update clearance_request set isapprovedbyvice=true,approved_at=$1 WHERE id = $2', [approved_at, id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating request ...");
        }
    },
    
    updateRequestDept: async (id,other_comment=null) => {
        
        try{
            const res = await pool.query('update clearance_request set isapprovedbydept=true, other_comment = $1 WHERE id = $2', [other_comment,id]);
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

