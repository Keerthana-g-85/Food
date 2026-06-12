const userModel = require('../models/userModel')
const pool = require('../config/db');
module.exports = async (req,res,next)=>{
    try{
        const result = await pool.query(
        "SELECT * FROM users WHERE id = $1",
        [req.user.id]
        );

        const user = result.rows[0];
    if (user.user_type !== "admin") {
      return res.status(401).send({
        success: false,
        message: "Only Admin ACess ",
      });
    } else {
      next();
    }
       
        
    }catch(error){
        res.status(500).send({
            success: false,
            message:'un-authorized access',
            error
        })
    }
}

