import { pool } from "../utils/db.js"; // Ensure the path is correct

export const Admin = {

    findByName: async (username) => {
        
        try{
            const res = await pool.query('SELECT * FROM admin WHERE username = $1', [username]);
            return res.rows[0];
        }
        catch(err){
            console.log("error fetching user...");
        }
    },


    findById: async (id) => {
        
        try{
            const res = await pool.query('SELECT office_name FROM admin WHERE id = $1', [id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error fetching user...");
        }
    },
    createAdmin:async(username, officename, role, staff_id, password,office_type,location=null)=>{
       
        try{
        const res = await pool.query(`insert into admin(username, office_name, role, staff_id, password,office_type,location) values($1,$2,$3,$4,$5,$6,$7)`,[username, officename, role, staff_id, password, office_type, location]);
        }
        catch(err){
            console.log("error inserting user...");
        }
    },

    resetpassAdmin:  async (password_reset,id) => {
        
        try{
            const res = await pool.query('update staff set password_reset=$1 WHERE id = $2', [password_reset,id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error reseting password...");
        }
    }, 

    updatePass: async (username,password,id) => {
        
        try{
            const res = await pool.query('update staff set username=$1 password=$2 WHERE id = $3', [username,password,id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating user...");
        }
    },

findByRole: async (role) => {
        
    try{
        const res = await pool.query('select id,office_type from admin WHERE role = $1', [role]);
        return res.rows;
    }
    catch(err){
        console.log("error fetching admin...");
    }
},

findForRequest: async(id)=>{
    try{
        const deptID = await pool.query(`select department.id as dept_id,department.name as dept_name from admin join staff on admin.staff_id = staff.id join department on staff.dept_id = department.id where admin.id=$1`,[id])
        return deptID.rows[0];   
    } catch(err){

    }
},
findForAdmin: async(id)=>{
    try{
        const admin = await pool.query(`select s.email   from admin join staff s on admin.staff_id = s.id where admin.id=$1`,[id])
        return admin.rows[0];   
    } catch(err){

    }
},

adminInfo: async(id)=>{
    try{
        const admin = await pool.query(`select s.fname, s.lname, s.sname, role from admin join staff s on admin.staff_id = s.id where admin.id=$1`,[id])
        return admin.rows[0];   
    } catch(err){

    }
}

};

