import { userRepostory } from "../../db/index.js"


 export const checkuserexist=async(filter)=>{
 
    return await userRepostory.getOne(filter)
  

}
export const createUser=async(DataUser)=>{
    return await userRepostory.create(DataUser)
}

export const GetProfile=async(filter)=>{
    return await userRepostory.getOne(filter)
}
export const uplaodprofilepicture=async(user,file)=>{
  const updateduser= await userRepostory.update({_id:user._id},{profilepic:file.path})
  return updateduser
}
