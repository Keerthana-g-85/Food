const pool = require("../config/db")

const createResturant = async(req,res)=>{
     console.log(req.body);
    try{
        const {title,image,food,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords} = req.body
    
        await pool.query(
            `INSERT INTO resturant (title,image,food,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
            RETURNING *`,
            [title,image,food,time,pickup,delivery,isOpen,logoUrl,rating,ratingCount,code,coords]
        )

        res.status(200).send({
            success:true,
            message:"resturent created"
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while creating resturent',
            error
        })
    }
}

const getAllResturentController = async (req,res) =>{
    try{
        const resturent = await pool.query(
            `SELECT * FROM RESTURANT`
        )
        if (resturent.length =0){
            return res.status(404).send({
                success:false,
                message:'resturent not found'
            })
        }
        res.status(200).send({
            success:true,
            resturent
        })


    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while creating resturent',
            error
        })
    }
}

const getResturentController = async (req,res) =>{

    const resturentId = req.params.id
    try{
        const resturent = await pool.query(
            `SELECT * FROM RESTURANT
            where id=$1`,[resturentId]
        )
        if (resturent.rows.length === 0){
            return res.status(404).send({
                success:false,
                message:'resturent not found'
            })
        }
        res.status(200).send({
            success:true,
            resturent: resturent.rows[0]
        })


    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while creating resturent',
            error
        })
    }
}

const deleteResturent = async(req,res) =>{
    try{
        const resturent = await pool.query(
            `SELECT * FROM RESTURANT
            where id=$1`,[req.params.id]
        )
        if (resturent.rows.length === 0){
            return res.status(404).send({
                success:false,
                message:'resturent not found'
            })
        }
        await pool.query(
            `delete from resturant
            where id=$1`,[req.params.id]
        )
        res.status(200).send({
            success:true,
            message:'Delete successfull'
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while deleting resturent',
            error
        })

    }
}
module.exports = {createResturant,getAllResturentController,getResturentController,deleteResturent}