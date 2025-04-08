import { pool } from "../utils/db";

export const clearedStaff = {
    findAll:async ()=>{
        const res = await pool.query(`select * from cleared_staff `);
        return res.rows; 
    },
    createCleared:async (fname, lname,sname,position=null)=>{
        try{
            const res = await pool.query(`insert into cleared_staff(fname, sname,lname,position) values($1, $2, $3, $4)`,[fname, sname,lname,position]);
            console.log('data inserted successfully');
        }
        catch(err){
            console.log('error while inserting data...');
        }
    }
}