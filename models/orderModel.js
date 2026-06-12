const pool = require('../config/db');

const createOrderTable = async () => {
  try {
    await pool.query(`
      DO $$ 
      BEGIN
        CREATE TYPE status AS ENUM ('pending','prepared', 'on the way','delivered');
      EXCEPTION
        WHEN duplicate_object THEN null; 
      END $$;
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS Orders (
        id SERIAL PRIMARY KEY,
        foods int ,
        payment int,
        buyer int,
        status  status default 'pending',
        foreign key (foods) references Food(id),
        foreign key (buyer) references users(id)
      )
    `);

    console.log("Table Order created ");

  } catch (error) {
    console.log(error);
  }
};

module.exports = createOrderTable;