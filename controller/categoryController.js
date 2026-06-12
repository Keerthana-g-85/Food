const pool = require('../config/db')
const createCategory = async(req,res) =>{
    console.log(req.body)
    try {
        const {title,image} = req.body
        await pool.query(
            `Insert into category(title, image) values($1,$2)
            RETURNING *`,[title,image]
        )

        res.status(200).send({
            success: true,
            message:'category created'

        })


    }catch(error){
        res.status(500).send({
            success: false,
            message:'Error in category Api'
        })

    }
}

const getCategory = async(req,res) =>{
    try{

        const category = await pool.query(
            'Select * from category'
        )

        res.status(200).send({
            success:true,
            category: category.rows
        })


    }catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message:'Error in getting all Api'
        })
    }
}

const getOneCategory = async(req,res) =>{
    const id = req.params.id
    try{
        const category = await pool.query(
            `Select * from category 
            where id=$1`,[id]
        )
        if (category.rows.length ===0){
            return res.status(404).send({
            success:false,
            message:'Not found'
        })
        }

        res.status(200).send({
            success:true,
            category: category.rows[0]
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message:'Error in gettingg Api'
        })
    }
}

const updateCategory = async(req,res)=>{
    try{
        const id = req.params.id 
        const {title,image} = req.body

        console.log(req.body)
        const existingCatageory = await pool.query(
            `SELECT * FROM category WHERE id = $1`,
            [id]
        );
        console.log(existingCatageory)
        if (existingCatageory.rows.length === 0){
            return res.status(404).send({
            success:false,
            message:'Not found'
        })
        }
        
        await pool.query(`
            update category
            set title=$1 , image = $2
            where id= $3
            RETURNING * `,[title || existingCatageory.rows[0].title,image || existingCatageory.rows[0].image,id])

        res.status(200).send({
            success:true,
            message: 'Updated'
        })
        }catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message:'Error in updating Api'

        })
    }
}

const deleteCatController = async (req, res) => {
  try {
    const id  = req.params.id;
    if (!id) {
      return res.status(500).send({
        success: false,
        message: "provide Category",
      });
    }

    const catageory = await pool.query(
            `SELECT * FROM category WHERE id = $1`,
            [id]
        );
     if (catageory.rows.length === 0){
            return res.status(404).send({
            success:false,
            message:'Not found'
        })
        }



    await pool.query(`
            delete from category
            where id= $1
            RETURNING * `,[id])

        res.status(200).send({
            success:true,
            message: 'Deleted'
        })
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "error in Delete APi",
      error,
    });
  }
};
module.exports = {createCategory,getCategory,getOneCategory,updateCategory,deleteCatController}