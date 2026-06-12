const foodModal = require("../models/foodModel");
const orderModel = require("../models/orderModel");

const pool = require('../config/db');

const createFoodController = async (req,res) =>{
    try {
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturent_id,
      rating,
      ratingCount
    } = req.body;

    const newFood = await pool.query(
        `INSERT INTO FOOD (title,description,price,imageUrl,foodTags,category,code,isAvailable,resturent_id,rating,ratingCount)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            RETURNING *`,[title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturent_id,
      rating,
      ratingCount]
    )
    
    res.status(201).send({
      success: true,
      message: "New Food Item Created",
      newFood,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in create food api",
      error,
    });
  }
}

const getAllFoodsController = async (req, res) => {
  try {
    const foods = await pool.query(
            `SELECT * FROM FOOD`
        )
        if (foods.length = 0){
            return res.status(404).send({
                success:false,
                message:'resturent not found'
            })
        }
    
    res.status(200).send({
      success: true,
      totalFoods: foods.length,
      foods:foods.rows,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Get ALL Foods API",
      error,
    });
  }
};

const getSingleFoodController = async (req, res) => {
   const foodId = req.params.id
    try{
        const food = await pool.query(
            `SELECT * FROM Food
            where id=$1`,[foodId]
        )
        if (food.rows.length === 0){
            return res.status(404).send({
                success:false,
                message:'resturent not found'
            })
    }
    res.status(200).send({
      success: true,
      food : food.rows,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in single Food API",
      error,
    });
  }
}

const updateFoodController = async (req, res) => {
  try {
       const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      resturent_id,
      rating,
      ratingCount
    } = req.body;
    const foodID = req.params.id;
    if (!foodID) {
      return res.status(404).send({
        success: false,
        message: "no food id was found",
      });
    }
    const existingFood= await pool.query(
            `SELECT * FROM food WHERE id = $1`,
            [foodID]
        );
    console.log(existingFood)
    if (existingFood.rows.length === 0){
        return res.status(404).send({
        success:false,
        message:'Not found'
    })
    }
    
    const updatedFood = await pool.query(`
        update Food
            set title=$1 , description = $2,
            price=$3,
            imageUrl=$4,
            foodTags=$5,
            category=$6,
            code=$7,
            isAvailable=$8,
            resturent_id=$9,
            rating=$10,
            ratingCount =$11
            where id= $12
            RETURNING * `,
            [title || existingFood.rows[0].title, description || existingFood.rows[0].description,
            price || existingFood.rows[0].price,imageUrl || existingFood.rows[0].imageUrl,
            foodTags || existingFood.rows[0].foodTags ,category || existingFood.rows[0].category,
            code || existingFood.rows[0].code,isAvailable || existingFood.rows[0].isAvailable,
            resturent_id || existingFood.rows[0].resturent_id,rating || existingFood.rows[0].rating , ratingCount || existingFood.rows[0].ratingCount,
            foodID])
    ;
    res.status(200).send({
      success: true,
      message: "Food Item Was Updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erorr In Update Food API",
      error,
    });
  }
};

const deleteFoodController = async (req, res) => {
  try {
   const id  = req.params.id;
    if (!id) {
      return res.status(500).send({
        success: false,
        message: "provide food",
      });
    }

    const food = await pool.query(
            `SELECT * FROM food WHERE id = $1`,
            [id]
        );
     if (food.rows.length === 0){
            return res.status(404).send({
            success:false,
            message:'Not found'
        })
        }
    await pool.query(`
            delete from food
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

const getFoodByResturantController = async (req,res) =>{
    try{
        const resturantId = req.params.id;
        if (!resturantId) {
            return res.status(404).send({
                success: false,
                message: "please provide id",
      });
    }

    const food = await pool.query(`Select food.id AS food_id,
        food.title,
        food.description,
        food.price,
        food.rating,
        food.category,
        resturant.id AS restaurant_id,
        resturant.title AS restaurant_name,
        resturant.image,
        resturant.delivery,
        resturant.pickup from food join resturant 
        on food.resturent_id = resturant.id WHERE food.resturent_id = $1`,
  [resturantId]
    )
        if (food.rows.length===0) {
      return res.status(404).send({
        success: false,
        message: "No Food Found with htis id",
      });
    }
    res.status(200).send({
      success: true,
      message: "food base on restuatrant",
      food: food.rows,
    });


    }catch(error){
        console.log(error);
        res.status(500).send({
        success: false,
        message: "Error In get SIngle Food API",
        error,
        });

    }
}

const placeOrderController = async (req, res) => {
  try {
    const { foods, buyer, cart } = req.body;
     if (!foods || !buyer || !cart) {
      return res.status(400).send({
        success: false,
        message: "Please provide foods, buyer and cart"
      });
    }
    let total = 0;
    cart.map((i) => {
      total += i.price;
    });

    const newOrder = await pool.query(
      `INSERT INTO Orders
      (foods, payment, buyer)
      VALUES ($1, $2, $3)
      RETURNING *`,
      [foods, total, buyer]
    );

    res.status(201).send({
      success: true,
      message: "Order Placed successfully",
      newOrder : newOrder.rows,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erorr In Place Order API",
      error,
    });
  }
};
const orderStatusController = async (req, res) => {
  try {
    const orderId = req.params.id;
    if (!orderId) {
      return res.status(404).send({
        success: false,
        message: "Please Provide valid order id",
      });
    }
    const { status } = req.body;
    const order = await pool.query(
      `UPDATE orders
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, orderId]
    );
    if (order.rows.length === 0) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }
    
    res.status(200).send({
      success: true,
      message: "Order Status Updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Order Status API",
      error,
    });
  }
};

module.exports = {
  createFoodController,
  getAllFoodsController,
  getSingleFoodController,
  getFoodByResturantController,
  updateFoodController,
  deleteFoodController,
  placeOrderController,
  orderStatusController
};