const express = require('express')
const { getUserController, updateUserController, resetPassword, updatePassword, deleteUserController } = require('../controller/userController');
const authMiddleware = require('../middleware/authMiddleware');


const router = express.Router()

// routes
// get user
router.get('/getUser', authMiddleware,getUserController);

router.put('/updateUser',authMiddleware,updateUserController)

router.put('/updatePassword',authMiddleware,updatePassword)

router.post('/resetPassword',authMiddleware,resetPassword)

router.delete('/deleteUser/:id',authMiddleware,deleteUserController)


module.exports = router