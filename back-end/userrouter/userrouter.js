import express from "express"
import { createuser,getalluser , getuserbyid, updateduser , deleteuser } from "../usercontroller/usercontroller.js"
const router = express.Router()
router.post("/create",createuser)
router.get("/Alluser",getalluser)
router.get("/user/:id",getuserbyid)
router.put("/update/:id",updateduser)
router.delete('/deleted/:id',deleteuser)
export default router
