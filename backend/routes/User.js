const express = require('express');
const userController = require('../controllers/User');
const router=express.Router();

router.get('/',userController);

module.exports=router;