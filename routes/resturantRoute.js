const express = require('express')
const { createResturant, getAllResturentController ,getResturentController , deleteResturent} = require('../controller/resturantController')
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router()

router.post('/create',authMiddleware,createResturant)

router.get('/getAll',authMiddleware,getAllResturentController)

router.get('/get/:id',authMiddleware, getResturentController)

router.delete('/delete/:id',authMiddleware, deleteResturent)

module.exports = router