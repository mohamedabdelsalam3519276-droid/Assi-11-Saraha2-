import {Router} from "express"
import { GetProfile, uplaodprofilepicture } from "./users.sevuce.js"
import { NotFoundException, SYS_MESSAGE, verifyToken } from "../../common/index.js"
import { decription, encription } from "../../common/utils/encryption.utilts.js"
import jwt from "jsonwebtoken"
import { isauthnticated } from "../../middlewares/authntication.middleware.js"
import { uploadfiles } from "../../common/utils/milter.utils.js"
import { fileValidation } from "../../middlewares/file-validation.middleware.js"
const router= Router()

router.get("/",isauthnticated,(req,res,next)=>{
  const{user}=req
  if(user.phoneNumber){
    user.phoneNumber=decription(user.phoneNumber)
  }
 return res.status(200).json({message:"done",data:{user}})    
    
})
 



router.patch("/upload-picture",isauthnticated,uploadfiles().single("pp"),fileValidation,async(req,res,next)=>{
  const updateduser = await uplaodprofilepicture(req.user,req.file)
  return res.json({message:"picture uploaded",data:{updateduser}})
})  

  




export default router



