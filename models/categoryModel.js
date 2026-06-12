const pool = require('../config/db');
// import pool from './db'

const createCategoryTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS category (
        id SERIAL PRIMARY KEY,
        title varchar(255) unique NOT NULL, 
        image varchar(255) default 'https://www.magnific.com/free-photos-vectors/default-profile'
      )
    `);

    console.log("Table category created ");

  } catch (error) {
    console.log(error);
  }
};

module.exports = createCategoryTable;