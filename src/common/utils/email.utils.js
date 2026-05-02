import nodemailer from "nodemailer";
export const sentEmail=async({to,subject,html}={})=>{
const transporter=nodemailer.createTransport({
    service:"gmail",
    host:"smtp.gmail.com",
    port:587,
    auth:{
        user:"mohamedabdelsalam3519.276@gmail.com",

        pass:"ksri auym ykjq stox"
    },
    
    
})
await transporter.sendMail({
    from:'"saraha app"<mohamedabdelsalam3519.276@gmail.com>',
    to,
    subject,
    html,
  
})
}