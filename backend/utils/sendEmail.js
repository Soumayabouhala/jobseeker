const nodemailer=require("nodemailer")
const sendEmail=async(email,subject,htmlmessage)=>{
    try {
        const transporter=nodemailer.createTransport({
            service:process.env.service,
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth:{user:process.env.emailUser,pass:process.env.pass}
            
            
        })

        //options for sending email
        const options ={
            from:"bouhalasoumaya@gmail.com",
            to:email,
            subject:subject,
            html:htmlmessage
        };
        // send email
        const info = await transporter.sendMail(options); // <--- Capture la réponse ici
        return true
    } catch (error) {
        console.error("Full error details:", JSON.stringify(error, null, 2));
        return false
    }
}
module.exports=sendEmail
