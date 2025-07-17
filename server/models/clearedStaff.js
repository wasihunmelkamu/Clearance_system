import { pool } from "../utils/db.js";

export const clearedStaff = {
    findAllCleared:async ()=>{
        const res = await pool.query(`select fname, sname, lname, position from cleared_staff limit 10`);
        return res.rows; 
    },

    getInfocleared:async(id)=>{
        try{
            const res = await pool.query(`select fname, lname, sname, phone, email, staff_id from cleared_staff where id=$1`,[id]);
            return res.rows[0]; 
        } catch(err){
            console.log(err)
        }
    },

    createCleared:async (fname, sname,lname,position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary)=>{
        try{
            const res = await pool.query(`insert into cleared_staff(fname, sname,lname,position,birthdate,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary) values($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14,$15)`,[fname, sname,lname,position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary]);
            console.log('data inserted successfully');
        }
        catch(err){
            console.log('error while inserting data...');
        }
    },
    updateCleared:async(position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary,id)=>{
        try{
            const res=await pool.query('update cleared_staff set position=$1, birthdate=$2, employment_date=$3, employment_type=$4, salary=$5, educational_level=$6, education_field=$7, descipline=$8, pension_number=$9, nonused_breaks=$10, public_transport=$11, last_time_salary=$12 where id = $13',[position,birth_date,employment_date,employment_type,salary,educational_level,education_field,descipline,pension_number,nonused_breaks,public_transport,last_time_salary,id])
        } catch(err){
            console.log(err)
        }
    }
}