import User from "../models/User.js"
import bcrypt from 'bcrypt'
import  jwt from "jsonwebtoken";
import Car from "../models/car.js";

const generateToken = (userId)=>{
    const payload = userId;
    return jwt.sign(payload, process.env.JWT_SECRET)
}
// register user
export const registeruser = async(req, res) =>{
    try {
        const{name, email, password } = req.body

        if(!name || !email || !password || password.length < 8){
            return res.json({success: false, message: 'fill all the fileds'})
        }

        const userExits = await User.findOne({email})
        if (userExits) {
            return res.json({success: false, message: 'user already exists'})
        }
        const hashedpassword = await bcrypt.hash(password, 10)
        const user = await User.create({name, email, password: hashedpassword})

        const token = generateToken(user._id.toString())
        res.json({success: true , token})
    } catch (error) {
         console.log(error.message);
         res.json({success: false , message: error.message})
         
    }
}

// user login


export const loginUser = async(req, res) =>{
      try {
         const{ email, password } = req.body
        const user = await User.findOne({email})
        if (!user) {
            return res.json({success: false, message: " user not find"})
        }
        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
             return res.json({success: false, message: " Invalid credentials"}) 

        }
         const token = generateToken(user._id.toString())
        res.json({success: true , token})
      } catch (error) {
           console.log(error.message);
         res.json({success: false , message: error.message})
      }
}

// get user data using token (JWT)

export const getuserdate = async(req, res) =>{
    try {
        const {user} = req;
        res.json({success: true, user})
    } catch (error) {
             console.log(error.message);
         res.json({success: false , message: error.message})
    }
}

// get all cars for the frontend


export const getcars = async(req, res) =>{
    try {
        const cars = await Car.find({isAvaliable : true})
        res.json({success: true , cars })
        
    } catch (error) {
             console.log(error.message);
         res.json({success: false , message: error.message})
    }
}