const pool = require("../config/db")
const bcrypt =require('bcryptjs')

//  get user info
const getUserController = async (req,res) =>{
    try{
        console.log(req.user.id)
        const user = await pool.query(`select * from users
            where id = $1`,[req.user.id])

        if (!user){
            return status(404).send({
                success:false,
                message:'user not found'
            })
        }
        res.status(200).send({
            success:true,
            message:'user get successfully',
            user: user.rows[0]
        })

    } catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message : 'error in get user api',
            error
        })
    }
}


const updateUserController = async (req,res)=>{
    try{
        const user = await pool.query(`select email from users
            where id = $1`,[req.user.id])

        if (!user){
            return status(404).send({
                success:false,
                message:'user not found'
            })
        }
        const {username,address,profile,phone}=req.body
        const existingUser = await pool.query(
            `SELECT * FROM users WHERE id = $1`,
            [req.user.id]
        );
        const currentUser = existingUser.rows[0];
        const updatedUser = await pool.query(
            `UPDATE users
            SET username = $1,
                address = $2,
                profile = $3,
                phone = $4
            WHERE id = $5
            RETURNING *`,
            [
                username || currentUser.username,
                address || currentUser.address,
                profile || currentUser.profile,
                phone || currentUser.phone,
                req.user.id
            ]
        );


        res.status(200).send({
            success:true,
            message:'user update successfully',
        })

    }catch(error){
        res.status(500).send({
            success: false,
            message : 'error in update user api',
            error
        })

    }
}

const resetPassword = async (req,res) =>{
    try{
        const {email,answer,password}=req.body
        const user = await pool.query(`select * from users where email =$1`,[email])

        if (user.rows.length === 0) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        if (user.rows[0].answer !== answer) {
            return res.status(400).send({
                success: false,
                message: "Wrong answer"
            });
        }

        var salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(password,salt)
        if (user.rows[0].answer === answer){
            await pool.query(
            `UPDATE users
            SET password = $1
            WHERE email = $2
            RETURNING *`,
            [hashedPassword,email]
        );
        }
        res.status(200).send({
            success: true,
            message: "Password reset successfully"
            });
        
    }catch(error){
        console.log(error)
        res.status(500).send({
            
            success: false,
            message : 'error in reset password',
            error
        })
    }
}

const updatePassword = async (req,res) =>{
    try{
        const user = await pool.query(`select * from users
            where id = $1`,[req.user.id])

        if (user.rows.length === 0){
            return res.status(404).send({
                success:false,
                message:'user not found'
            })
        }
        const {oldPassword , newPassword } = req.body 
        if (!oldPassword || !newPassword){
            return res.status(400).send({
                succes:false,
                message:'enter the password'
            })
        }

        const isMatch = await bcrypt.compare(oldPassword,user.rows[0].password)
        var salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(newPassword,salt)

        if (!isMatch){
        return res.status(400).send({
            success:false,
            message:'Old password is incorrect'
        });
        }
        await pool.query(
            `UPDATE users
            SET password = $1
            WHERE id = $2
            RETURNING *`,
            [hashedPassword,req.user.id]
        );

        res.status(200).send({
            success:true,
            message:'user password update successfully',
        })

        }catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message : 'error in update user api',
            error
        })

    }
}

const deleteUserController = async(req,res) =>{
    try{
        await pool.query (
            `DELETE FROM USERS WHERE ID=$1`,[req.params.id]
        )
        return res.status(200).send({
            success:true,
            message:'your account deleted'
        })
    }catch(error){
        res.status(500).send({
            success: false,
            message : 'error ideletion',
            error
        })

    }

}
module.exports ={getUserController,updateUserController,resetPassword,updatePassword,deleteUserController}