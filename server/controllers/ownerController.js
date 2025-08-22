import imagekit from "../config/imagekit.js";
import Booking from "../models/Booking.js";
import Car from "../models/car.js";
import user from "../models/User.js";
import fs from 'fs';


export const changeRoleToOwner = async (req , res)=>{
    try {
        const {_id} = req.user;
        await user.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "now you can list cars"})
    } catch (error) {
         console.log(error.message);
          res.json({success: false, message: error.message})
         
    }
}

// api to list car


export const addcar = async(req, res)=>{

    try {
        const {_id} = req.user;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;


        // upload image to imagekit
        const fileBuffer = fs.readFileSync(imageFile.path)
       const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/cars'

        })
        // For URL Generation, works for both images and videos
     var optimizedimageurl = imagekit.url({
    path : response.filePath,
    transformation : [
        {width : '1280'},  // width resizing
        {quality : 'auto'}, // auto compression
        {format : 'webp'}   // convert to modern format
    ]
});
    const image = optimizedimageurl
    await car.create({...car, owner: _id, image})
    res.json({success: true, message: "car Added"})

 
    } catch (error) {
        console.log(error.message);
          res.json({success: false, message: error.message})
    }
}

 // api to list owner cars
export const getownercars = async(req, res) =>{
    try {
        const {_id} = req.user;
        const cars = await Car.find({owner: _id })
        res.json({success: true, cars })

    } catch (error) {
         console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// api to toggle car availability

export const togglecarAvailability = async (req, res) =>{
     try {
        const {_id} = req.user;
        const {carId} = req.body;
        const cars = await Car.findById(carId)
        if (Car.owner.toString() !== _id.toString()) {
            return res.json({success: false, message: "unauthorized"})
        }
        Car.isAvaliable = !Car.isAvaliable;
        await Car.save()

      res.json({success: true, message: "Availability Toggled" })
    } catch (error) {
         console.log(error.message);
        res.json({success: false, message: error.message})
    }
}


export const deletecar = async (req, res) =>{
     try {
        const {_id} = req.user;
        const {carId} = req.body;
        const cars = await Car.findById(carId)
        if (Car.owner.toString() !== _id.toString()) {
            return res.json({success: false, message: "unauthorized"})
        }
        Car.owner = null;
        Car.isAvaliable = false;

        await Car.save()

      res.json({success: true, message: "Car Removed" })
    } catch (error) {
         console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
// api to get dashboard data

export const getDashboardData = async (req, res) =>{
   try {
     const {_id, role} = req.user;

     if (role !== 'owner') {
        return res.json({success: false, message: "unauthorized"})
     }
     const cars = await Car.find({owner: _id })
     const Bookings = await Booking.find({owner: _id }).populate('car').sort({createdAt: -1});

     const pendingBookings = await Booking.find({owner: _id, status:"pending"})
     const completedBooking = await Booking.find({owner: _id, status:"confirmed"})

     // Calculate monthlyRevenue from bookings where status is confirmed

     const monthlyRevenue = Bookings.slice().filter(booking => booking.status === 'confirmed').reduce((acc, booking) => acc + booking.
       price, 0)
       const dashboardData = {
             totalCars: cars.length,
             totalBookings: Bookings.length,
             pendingBookings: pendingBookings.length,
             completedBookings: completedBooking.length,
             recentBookings: Bookings.slice(0,3),
             monthlyRevenue
   }
         res.json({ success: true, dashboardData });
   } catch (error) {
      console.log(error.message);
      res.json({success: false, message: error.message})
   }
}

//api to update user image


export const updateuserimage = async(req, res)=>{
    try {
        const {_id } = req.user;
       
        const imageFile = req.file;


        // upload image to imagekit
       const fileBuffer = fs.readFileSync(imageFile.path)
       const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/users'

        })
        // For URL Generation, works for both images and videos
     var optimizedimageurl = imagekit.url({
         path : response.filePath,
         transformation : [
           {width : '400'},  // width resizing
           {quality : 'auto'}, // auto compression
           {format : 'webp'}   // convert to modern format
    ]
});
   const image = optimizedimageurl;
   await user.findByIdAndUpdate(_id, {image});
   res.json({success: true, message: "image updated"})

    } catch (error) {
        console.log(error.message);
      res.json({success: false, message: error.message})
    }
}