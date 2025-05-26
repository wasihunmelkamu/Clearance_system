import { pool } from "../utils/db.js"; // Ensure the path is correct

export const User = {


        findAll: async () => {
        
        try{
            const res = await pool.query('SELECT id, fname, sname, lname,email,phone,address,photo_url,id_number FROM staff');
            return res.rows;
        }
        catch(err){
            console.log("error getting user...");
        }
    },
    findByEmail: async (email) => {       
        
        try{
            const res = await pool.query('SELECT * FROM staff WHERE email = $1', [email]);
            return res.rows[0];
        }
        catch(err){
            console.log(err);
        }
    },
    findById: async (id) => {
        
        try{
            const res = await pool.query('SELECT s.id, s.fname,s.sname,s.lname,s.email,s.phone,s.address,s.is_academic,d.name, dept_id, s.photo_url FROM staff s join department d on s.dept_id=d.id WHERE s.id = $1', [id]);
            return res.rows[0];
    }
        catch(err){
            console.log(err);
        }
    },
       findByIdNum: async (idNum) => {
        try{
            const res = await pool.query('SELECT id FROM staff WHERE id_number = $1', [idNum]);
            return res.rows[0];
        }
        catch(err){
            console.log("error inserting user...");
        }
    },
    createUser:async(fname, sname,lname, email, password , phone = null, address, isAcademic, dept_id, photo_url)=>{
       
        try{
        const res = await pool.query(`insert into staff(fname, sname, lname, email, password, phone, address, is_academic, dept_id, photo_url) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,[fname, sname, lname, email, password ,phone, address, isAcademic, dept_id,photo_url]);    
    }
        catch(err){
            return ("error inserting user...");
        }
    },

    resetpassUser:  async (password_reset,id) => {
        
        try{
            const res = await pool.query('update staff set password_reset=$1 WHERE id = $2', [password_reset,id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error inserting user...");
        }
    }, 

    updatePass: async (password,id) => {
        
        try{
            const res = await pool.query('update staff set password=$1 WHERE id = $2', [password,id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error inserting user...");
        }
    }, 

    staffDept:async ()=>{
        try{
            const res = await pool.query('select id as dept_id, name from department');
            return res.rows;
        } catch(err){
            return err;
        }
    },
    logged:async(id)=>{
        try{
            const res = await pool.query('select * from logged_users where staff_id = $1',[id]);
            return res.rows.length > 0 ? true:false;
        }catch(err){
            return err;
        }
    },
    addlogger: async(id)=>{
        try{
            const res = await pool.query(`insert into logged_users(staff_id) values($1)`,[id]);
            console.log("successfully Entered");
        }catch(err){
            console.log(err);
        }
    },
    editUser:async(fname,sname,lname,email,phone,address,photo_url,id)=>{
        try{
            const res = await pool.query('update staff set fname=$1, lname=$2, sname=$3, email=$4, phone=$5, address=$6, photo_url=$7 where id=$8',[fname,sname,lname,email,phone,address,photo_url,id])
            return res.rows[0];
        }
        catch(err){
            console.log("error updating record ...");
        }
    },

    deleteUser:async(id)=>{

        try{
            const res=await pool.query('delete from staff WHERE id = $1', [id]);
        }
        catch(err){
            console.log(err);
        }

    },
    fetchPassword:async(id)=>{
        try{
            const res = await pool.query('select password from staff where id = $1 ',[id])
            return res.rows[0];
        }catch(err){
            console.log(err);
        }
    }
};

