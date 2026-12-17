require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer= require("nodemailer")
const db= require("./db");
const app= express()
const port = process.env.PORT||3000;


app.use(cors()); // frontend ko api call ki permission
app.use(express.json()) ; // JSON body ko read karna

app.get("/", (req, res) => {
    res.status(200).json({ ok: true, message: "Server is running" });
});

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    },
});

app.post("/contact",async(req,res)=>{
    const {name,email,message} = req.body;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!name||name.trim().length<2){
        return res.status(400).json({
            ok:false,
            error:"Name should have atleast 2 letters. "
        });
    }
    if(!email || !emailPattern.test(email.trim())){
        return res.status(400).json({ ok:false , error :"Enter valid Email. "});
    }

    if(!message || message.trim().length <10){
        return res.status(400).json({
            ok:false, error:"Message should have atleasy 10 Characters"
        });
    }

    try{
        db.prepare("INSERT INTO messages(name,email,message)VALUES(?,?,?)").run(
            name.trim(),
            email.trim(),
            message.trim()
        );
        try{
            await transporter.sendMail({
                from:`"Portfolio Contact" <${process.env.EMAIL_USER}>`,
                to:process.env.EMAIL_TO,
                replyTo:email.trim(),
                subject:`New portfolio message from ${name.trim()}`,
                text:`Name:${name.trim()}\nEmail:${email.trim()}\n\nMessage:\n${message.trim()}`,
            });
            return res.status(200).json({ok:true,message:"Message received"});
        }
        catch(error){
            console.error("Email send error :",error);
            return res.status(200).json({ok:true,message:"Message saved, email failed"});
        }
    } 
    catch(error){
        console.error("Database error :",error);
        return res.status(500).json({ok:false, error:"Server error. Try again later."});
    }
})
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
})