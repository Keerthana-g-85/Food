const pool = require('../config/db');
// import pool from './db'

const createResturantTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS resturant (
        id SERIAL PRIMARY KEY,
        title varchar(255) unique NOT NULL, 
        image varchar(255) default 'https://www.magnific.com/free-photos-vectors/default-profile',
        food  TEXT[],
        time timestamp,
        pickup boolean default True,
        delivery boolean default True,
        isOpen boolean default True,
        logoUrl varchar(255) ,
        rating int default 1 CHECK (rating BETWEEN 1 AND 5),
        ratingCount varchar(255),
        code varchar(255),
        coords jsonb Not null,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Table resturent created ");

  } catch (error) {
    console.log(error);
  }
};

module.exports = createResturantTable;