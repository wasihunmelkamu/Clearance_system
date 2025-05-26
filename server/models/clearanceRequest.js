import { pool } from "../utils/db.js";

export const Request = {
    findAll: async ()=>{
        try{
            const res = await pool.query('SELECT cr.staff_id, s.fname , s.lname, s.sname, s.email, cr.current_position, cr.unfinished_projects, cr.reason, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id WHERE  cr.isapprovedbydept=false or cr.isapprovedbyvice=false');
            return res.rows;
        } catch(err){
            console.log(err);
        }
    },
    findByDept: async (deptId) => {
        try{
            const res = await pool.query('SELECT cr.staff_id,cr.status, s.fname as staff_fname, s.lname as staff_lname, s.sname as staff_sname, s.email, cr.current_position, cr.unfinished_projects, cr.reason, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id WHERE cr.dept_id = $1 and isapprovedbydept=false', [deptId]);
            return res.rows;
        } catch(err){
            console.log(err);
        }
    },
    findForVice: async () => {
        try{
            const res = await pool.query(`SELECT cr.staff_id as staff_id, cr.status_vice, s.fname as staff_fname, s.sname as staff_sname, s.lname as staff_lname, s.email, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbyvice=false and isapprovedbydept=true and status='Approved' and status_vice = 'Pending'`);
            return res.rows;
        } catch(err){
            console.log(err);
        }
    },
    findForHR: async () => {
        try{
            const res = await pool.query('SELECT cr.staff_id, s.fname , s.lname, s.sname, s.email, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbyHR=false');
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },

    findViceHR: async () => {
        try{
            const res = await pool.query('SELECT cr.staff_id, s.fname, s.lname, s.sname, s.email, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbyvice=false and isapprovedbydept=true');
            return res.rows;
        } catch(err){
            console.log("error while fetching data...");
        }
    },

    findDeptHR: async () => {
        try{
            const res = await pool.query('SELECT cr.staff_id, s.fname, s.lname, s.sname, s.email, cr.created_at, d.name as dept_name FROM clearance_request cr join staff s on cr.staff_id = s.id join department d on d.id = cr.dept_id where isapprovedbydept=false');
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
            const res = await pool.query(`update clearance_request set isapprovedbyvice=true, status_vice='Approved', approved_at=$1 WHERE staff_id = $2`, [approved_at, id]);
            return res.rows[0];
        }
        catch(err){
            console.log(err);
        }
    },
    
    updateRequestDept: async (id) => {
        
        try{
            const res = await pool.query(`update clearance_request set isapprovedbydept=true,  status = 'Approved' WHERE staff_id = $1`, [id]);
            return res.rows[0];
        }
        catch(err){
            console.log(err);
        }
    },
      rejectRequest: async (id,status_name,approvedby,action, other_comments=null) => {
        try{
            const res = await pool.query(`update clearance_request set ${approvedby}=true,  ${status_name} =$1, other_comments=$2 WHERE staff_id = $3`, [action, other_comments,id]);
            return res.rows[0];
        }
        catch(err){
            console.log(err);
        }
    },

    deleteRequest: async (id) => {
        try{
            const res = await pool.query('delete from clearance_request WHERE staff_id = $1', [id]);
            res.json({message:"deleted successfully"})
        }
        catch(err){
            if(err.code=='DUP') return console.log(err.message);
        }
    }
};

