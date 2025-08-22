import express from "express"

import { protect } from "../middleware/auth.js";
import { addcar, changeRoleToOwner, deletecar, getDashboardData, getownercars, togglecarAvailability, updateuserimage } from "../controllers/ownerController.js";
import upload from "../middleware/multer.js";


const ownerRouter = express.Router();


ownerRouter.post("/change-role", protect, changeRoleToOwner)
ownerRouter.post("/add-car", upload.single("image"), protect , addcar)
ownerRouter.get("/cars",  protect , getownercars)
ownerRouter.post("/toggle-car", protect , togglecarAvailability)
ownerRouter.post("/delete-car", protect , deletecar)
ownerRouter.get("/dashboard", protect , getDashboardData)

ownerRouter.post('/update-image' , upload.single("image"), protect, updateuserimage)


export default ownerRouter;