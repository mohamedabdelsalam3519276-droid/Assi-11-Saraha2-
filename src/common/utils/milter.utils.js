import { request } from "express"
import multer, { diskStorage } from "multer"
import fs from "node:fs"
import {badrequestexception}  from "./error.utils.js";
 export const uploadfiles=(allowedtype=["image/png","image/jpeg","image/gif"])=>{
    return multer({
        fileFilter:(req,file,cb)=>{
            if (!allowedtype.includes(file.mimetype)) {
              return  cb(new badrequestexception("invalid file type"),false)
            }
             cb(null,true)
        },
        //limits:{fileSize:500000},
        storage:diskStorage({
            destination:(req,file,cb)=>{
              if (!fs.existsSync( `uploads/${req.user._id}`)) {
                 fs.mkdirSync(`uploads/${req.user._id}`)
              }
               cb(null , `uploads/${req.user._id}`)
            },
            filename:(request,file,cb)=>{
                console.log({file})
                cb(null,Date.now() + Math.random() + "__" + file.originalname)
            }
            
        
    }) 
})
    }