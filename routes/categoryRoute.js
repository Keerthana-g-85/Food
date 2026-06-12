const express = require('express')

const authMiddleware = require('../middleware/authMiddleware');
const { createCategory, getCategory, getOneCategory, updateCategory, deleteCatController } = require('../controller/categoryController');

const router = express.Router()

router.post('/create',authMiddleware,createCategory)
router.get('/getAll',getCategory)
router.get('/get/:id',getOneCategory)
router.put('/update/:id',updateCategory)
router.delete('/delete/:id',deleteCatController)

module.exports = router