// Creates server and APIs
const express = require('express')
// frontend and backend communication
const cors = require("cors");
// Logs requests
const morgan = require('morgan')
// Loads environment variables.
const dotenv = require('dotenv')


const pool = require('./config/db');
const user_table = require('./models/userModel');
const resturent_table = require('./models/resturantModel')
const category_table = require('./models/categoryModel')
const food_table = require('./models/foodModel')
const order_table = require('./models/orderModel')
// Loads .env file
dotenv.config()

// rest object : here app represent the server : Create my backend application.
const app = express()




// middlewares
app.use(cors());
// Whenever JSON comes, convert it into JavaScript object. or else it returns undefined 
app.use(express.json());
app.use(morgan("dev"));


app.use('/api/v1/test',require('./routes/testRoute'))
app.use('/api/v1/auth',require('./routes/authRoute'))
app.use('/api/v1/user',require('./routes/userRoute'))
app.use('/api/v1/resturant',require('./routes/resturantRoute'))
app.use('/api/v1/category',require('./routes/categoryRoute'))
app.use('/api/v1/food',require('./routes/foodRoute'))




// route
// req: Request (contain information sent by the client)
// res: Response ( send data back )
// here req will not be empty it contain method,url ,headers
app.get('/',(req,res)=> {
    return res.status(200).send("<h1>Welcome to food App sever</h1>");
})


pool.query('select now()', (err, res) => {
    if(err){
        console.log("Database Connection Failed");
        console.log(err);
    }
    else{
        console.log("Database Connected Successfully");
        console.log(res.rows);
    }
});



// start server 
const PORT = process.env.PORT

//before starting server: Create Tables Connect Database pPerform Startup Tasks

const startServer = async () => {
  try {

    await user_table();
    await resturent_table();
    await category_table();
    await food_table();
    await order_table();
    // listen : start the server and wait for requests on port 8080
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });

  } catch(error) {
    console.log(error);
  }
};

startServer();


