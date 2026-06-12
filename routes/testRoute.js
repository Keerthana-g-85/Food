const express = require('express')

const router = express.Router()

const {testUserController} = require('../controller/testController')

router.get('/test-user',testUserController);

module.exports = router