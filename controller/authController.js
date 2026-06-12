const pool = require('../config/db');
const bcrypt =require('bcryptjs')
const JWT =require('jsonwebtoken')

// register
const registerController = async(req,res) => {
try{
    const {username,email,password,phone,address,user_type,profile,answer}=req.body

    // validation : in sql we gave not null so validate 
    // if (!username || !email || !password || !address || !phone) {
    //     return res.status(500).send({
    //         success : false,
    //         message : 'Please provide all fields'
    //     })
    // }

    //  check existing user 
    // const existingUser = await pool.query(
    //   `SELECT * FROM users WHERE email = $1`,
    //   [email]
    // );
    // if (existingUser.rows.length > 0) {
    //   return res.status(400).send({
    //     success: false,
    //     message: 'Email already registered'
    //   });
    // }


    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password,salt)
    //  can also write
    // const hashedPassword = await bcrypt.hash(password, 10);


    // create new user 

    const result = await pool.query(
      `
      INSERT INTO users(username,email,password,phone,address,user_type,profile,answer)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *
      `,
      [username,email,hashedPassword,phone,address,user_type,profile,answer]);

    res.status(201).send({
      success: true,
      message: 'Successfully Registered',
      user: result.rows[0]
    });

    }catch(error){
        console.log(error)
        res.status(500).send({
            success: false,
            message:'error in register api',
            error
        })
    }
    };

// login
    const loginController = async (req,res) =>{
    try{
        const {email,password}= req.body

        if (!email || !password){
            return res.status(500).send({
            success: false,
            message:'please provide email and password',
    })
    }

    // const user = await pool.query(
    //     `Select email,password from users where email=$1 and password=$2`,
    //     [email,password]
    // )
    // if (user.rows.length != 1 ) {
    //   return res.status(400).send({
    //     success: false,
    //     message: 'User not found or check ur passsword'
    //   });
    // }

    const user = await pool.query(
    `Select * from users where email=$1 `,
    [email]
    )
    if (user.rows.length != 1 ) {
      return res.status(400).send({
        success: false,
        message: 'User not found'
      });
    }

    //  it contain array of object as output so use rows[0] otherwise it will be undefined as password is not inside in the array
    // bcrypt.compare() returns true or false, not a password.
    const isMatch = await bcrypt.compare(password,user.rows[0].password)
    if (!isMatch ) {
      return res.status(400).send({
        success: false,
        message: 'invalid password'
      });
    }

    //  token
    const token = JWT.sign({id:user.rows[0].id},process.env.JWT_SECRET,{
        expiresIn : '7d',
    })
    
    res.status(200).send({
        success:true,
        message : 'login successfull',
        token,
        user
    })


    }catch(error){
        console.log(error)
        res.status(500).send({
        success: false,
        message:'error in login api',
        error
    })
    }

}

module.exports = {registerController,loginController}