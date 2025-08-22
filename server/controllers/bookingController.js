// function to chack avalaibility of for a givem date

import Booking from "../models/Booking.js"
import Car from "../models/car.js"


const chackAvailabilty = async(Car, pickupdate,returnDate )=>{
    const bookings = await Booking.find({
        Car,
        pickupDate: {$1te: returnDate},
        returnDate: {$1te: returnDate},
    })
    return Booking.length === 0;
}

// api to chack avaialbility of cars for the given date and location


export const checkAvailabilityofcar = async(req, res)=>{
    try {
        const {location, pickupDate, returnDate} = req.body
        const cars = await Car.find({location, isAvaliable: true})

        //check car availability for the given date range using promise
        const availableCarsPromises = cars.map(async (Car)=>{
          const isAvaliable =  await chackAvailabilty(Car._id, pickupDate, returnDate)
          return {...Car._doc, isAvaliable: isAvaliable}
        })
        let availablecars = await promise.all(availableCarsPromises);
        availablecars = availablecars.filter(car => car.isAvaliable === true)
        res.json({success: true, availablecars})

    } catch (error) {
        console.log(error.message);
         res.json({success: false, message:error.message})
        
    }
}

  // api to create booking


  export const createbooking = async (req, res) =>{
    try {
        const {_id} = req.user;
        const {car, pickupDate, returnDate} = req.body;

        const isAvaliable = await chackAvailabilty(car, pickupDate, returnDate)
        if(!isAvaliable){
         res.json({success: false, message:"car is not available"})
        }

        const carDate = await car.findById(car)

        // Calculate price based on pickup Date and returnDate
         const picked = new Date(pickupDate);
         const returned = new Date(returnDate);
         const noofDays = Math.ceil((returned -picked) / (1000 * 60 * 60 * 24))
         const price = carDate.priceperday *noofDays;
          await Booking.create({car, owner: carDate.owner, user: _id, pickupDate , returnDate, price})

          res.json({success: true, message: "Booking Created"})

    } catch (error) {
        console.log(error.message);
         res.json({success: false, message:error.message})
    }
  }


  // API to List User Bookings
export const getUserBookings = async (req, res)=>{
   try {
     const {_id} = req.user;
     const bookings = await Booking.find({ user: _id }).populate("car").sort
     ({createdAt: -1})
     res.json({success: true, bookings})
   } catch (error) {
    console.log(error.message);
    res.json({success: false, message: error.message})
   }
 }


 export const getOwnerBookings = async (req, res)=>{
       try {
          if(req.user.role !== 'owner') {
          return res.json({ success: false, message: "Unauthorized" })
          }
          const bookings = await Booking.find({owner: req.user._id}).populate
          ('car user').select("-user.password").sort({createdAt: -1 })
          res.json({success: true, bookings})
        } catch (error) {
            console.log(error.message);
             res.json({success: false, message: error.message})
        }
   }



   export const changeBookingStatus = async (req, res)=>{
try {
const {_id} = req.user;
const {bookingId, status} = req.body
const booking = await Booking.findById(bookingId)
if(booking.owner.toString() !== _id.toString()){
return res.json({ success: false, message: "Unauthorized"})
}
booking.status = status;
await booking.save();
res.json({ success: true, })
} catch (error) {
console.log(error.message);
res.json({success: false, message: error.message})
}
}