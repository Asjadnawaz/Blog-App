import express from 'express';
import multer from 'multer';
import { createUser } from '../controllers/user.controller.js';
import { upload } from '../middleware/multer.middleware.js'
import { createUserValidation, validate } from '../middleware/validator.middleware.js';
import asyncHandler from '../../utils/asyncHandler.utils.js';



const router = express.Router();

const imageFields = [
    {name: 'profile', maxCount: 1} ,
    {name: 'banner', maxCount: 1}
];

//User Routes

router.route('/create').post(
    upload.fields([...imageFields]),
    createUserValidation,
    validate,
    asyncHandler(createUser));



export default router;