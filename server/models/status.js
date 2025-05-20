import { pool } from "../utils/db.js";

export const Status = {

   findById: async (staff_id) => {
        
        try{
            const res = await pool.query(`SELECT 
                cs.id, cs.staff_id, cs.description, cs.updated_at,cs.admin_id , s.fname, s.lname, s.sname, ad.office_name 
                FROM clearance_status cs 
                join staff s on s.id = cs.staff_id
                join admin ad on ad.id = cs.admin_id
                WHERE cs.staff_id = $1`, [staff_id]);
            console.log(res.rows);
                return res.rows;
        }
        catch(err){
            console.log(err);
        }
    },

    findByAll: async () => {
        
        try{
            const res = await pool.query(`
         SELECT 
    s.id AS staff_id,
    s.fname,
    s.sname,
    s.lname,
    s.email,
    latest.updated_at,
    CASE 
        WHEN EXISTS (
            SELECT 1 
            FROM clearance_status cs 
            WHERE cs.staff_id = s.id 
              AND cs.description = 'pending'
        ) THEN 'pending'
        ELSE 'completed'
    END AS status
FROM staff s
JOIN LATERAL (
    SELECT cs.updated_at
    FROM clearance_status cs
    WHERE cs.staff_id = s.id
    ORDER BY cs.updated_at DESC
    LIMIT 1
) AS latest ON true;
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
    
},
};

