const express = require("express")
const cors = require("cors")
const nodemailer = require("nodemailer");
const mongoose = require("mongoose")


const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://srimathimern:mern@cluster0.vzrebun.mongodb.net/passkey?retryWrites=true&w=majority&appName=Cluster0").then(function(){
    console.log("DB Connected...")
}).catch(function(){console.log("DB Connected failled")})

const credential = mongoose.model("credential",{},"bulkmail")






app.post('/sendmail', function (req, res) {

    var msg = req.body.msg
    var emaillist = req.body.emaillist


credential.find().then(function(data){
    console.log(data[0].toJSON())

    const transporter = nodemailer.createTransport({

    service: "gmail",
    auth: {
        user: data[0].toJSON().user,
        pass: data[0].toJSON().pass,
    }
});

    new Promise(async function(resolve,reject)
{
  try {
        for (var i = 0; i < emaillist.length; i++) {

          await  transporter.sendMail(
                {
                    from: "srimathimern@gmail.com",
                    to: emaillist[i],
                    subject: "HI,Developers",
                    text: msg
                },
               
            ) 
            console.log("Email send to " + emaillist[i])
        }
          resolve("success")
    }
    catch(error){
       reject("failed")
    }
}).then(function()
{
    res.send(true)
}).catch(function(){
    res.send(false)
})

}).catch(function(error){
    console.log(error)
})
  

   


    
})
app.listen(5000, function () {
    console.log("Server started...")
})