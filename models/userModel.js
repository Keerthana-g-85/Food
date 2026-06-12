const pool = require('../config/db');
// import pool from './db'

const bcrypt =require('bcryptjs')

const createTables = async () => {
  try {

    // try {
    //    await pool.query(`
    //     CREATE TYPE user_type AS ENUM ('client', 'admin', 'vendor');
    //     `);

    // console.log("ENUM Created");

    // } catch(err) {

    //     if(err.code === '42710'){
    //         console.log("ENUM Already Exists");
    //     } else {
    //         throw err;
    //     }
    // }

    await pool.query(`
      DO $$ 
      BEGIN
        CREATE TYPE user_type AS ENUM ('client', 'admin', 'vendor');
      EXCEPTION
        WHEN duplicate_object THEN null; 
      END $$;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username varchar(255) unique NOT NULL, 
        email varchar(255) unique NOT NULL,
        password varchar(255)NOT NULL,
        address varchar(255) ,
        phone varchar(20),
        user_type user_type NOT NULL default 'client',
        profile varchar(255) default 'https://www.magnific.com/free-photos-vectors/default-profile'
      )
    `);

    await pool.query(
      `ALTER TABLE users add COLUMN IF NOT EXISTS  ANSWER VARCHAR(255) NOT NULL Default ''`
    )

    console.log("Tables created ");

  } catch (error) {
    console.log(error);
  }
};

module.exports = createTables;