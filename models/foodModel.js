const pool = require('../config/db');
// import pool from './db'

const createFoodTable = async () => {

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS Food (
        id SERIAL PRIMARY KEY,
        title varchar(255) unique NOT NULL, 
        description varchar(255) unique NOT NULL, 
        price int not null ,
        imageUrl varchar(255) default 'https://www.magnific.com/free-photos-vectors/default-profile',
        foodTags varchar(255) ,
        category varchar(255),
        code varchar(255),
        isAvailable boolean,
        rating int default 1 CHECK (rating BETWEEN 1 AND 5),
        ratingCount varchar(255),
        resturent_id int,
        foreign key (resturent_id) references resturant(id)
        
      )
    `);

    console.log("Table Food created ");

  } catch (error) {
    console.log(error);
  }
};

module.exports = createFoodTable;