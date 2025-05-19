import { pool } from "../utils/db.js";

export const Status = {

   findById: async (staff_id) => {
        
        try{
            const res = await pool.query('SELECT * FROM clearance_status WHERE staff_id = $1', [staff_id]);
            return res.rows;
        }
        catch(err){
            console.log("error while fetching data...");
        }
    },

    findByAll: async () => {
        
        try{
            const res = await pool.query(`
        SELECT 
            staff_id,
            description,
            updated_at,
            fname,
            sname,
            lname,
            email
        FROM (
            SELECT 
                cs.staff_id, 
                cs.description, 
                cs.updated_at,
                s.fname,
                s.sname,
                s.lname,
                s.email,
                CASE 
                    WHEN COUNT(CASE WHEN cs.description = 'pending' THEN 1 END) = 0 THEN 'completed'
                    ELSE 'pending'
                END AS status,
                ROW_NUMBER() OVER (PARTITION BY cs.staff_id ORDER BY cs.updated_at DESC) AS rn
            FROM 
                clearance_status cs
            JOIN 
                staff s ON cs.staff_id = s.id
            GROUP BY 
                cs.staff_id, cs.description, cs.updated_at, s.fname, s.sname, s.lname, s.email
        ) sub WHERE rn = 1;
    `);
            return res.rows;
        }
        catch(err){
            console.log(err);
        }
    },
    createStatus: async (rows) => {
        const values = [];
        const params = [];
    
        rows.forEach((row, rowIndex) => {
            const placeholders = row.map((_, colIndex) => `$${params.length + colIndex + 1}`);
            values.push(`(${placeholders.join(', ')})`);
            params.push(...row);
        });
    
        const query = `
            INSERT INTO clearance_status (description, staff_id, admin_id)
            VALUES ${values.join(', ')}
            RETURNING *;
        `;
    
        try {
            const result = await pool.query(query, params);
            return result.rows;
        } catch (error) {
            console.error('Insert failed:', error);
            throw error;
        }
    },

    updateStatus: async (description,staff_id,admin_id) => {
        
        try{
            const res = await pool.query('update clearance_status set description=$1 WHERE staff_id = $1 and admin_id=$2', [description,staff_id,admin_id]);
            return res.rows[0];
        }
        catch(err){
            console.log("error updating record ...");
        }
    },
    
    
    deleteStatus: async (id) => {
        
        try{
            await pool.query('delete from clearance_status WHERE staff_id = $1', [id]);
            console.log("deleted successfully");
        }
        catch(err){
            console.log("error deleting record ...");
        }
    },

        progressStatus: async (id) => {
        
        try{
            const res = await pool.query('select description from clearance_status WHERE staff_id = $1', [id]);
            return res.rows;
        }
        catch(err){
            return err;
        }
    
}
};

