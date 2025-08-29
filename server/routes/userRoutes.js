import express from 'express';
import { getcars, getuserdate, loginUser, registeruser } from '../controllers/userContrillers.js';
import { protect } from '../middleware/auth.js';


const userRouter = express.Router();

userRouter.post('/register', registeruser)
userRouter.post('/login', loginUser)
userRouter.get('/data', protect, getuserdate)
userRouter.get('/cars', getcars)

export default userRouter
