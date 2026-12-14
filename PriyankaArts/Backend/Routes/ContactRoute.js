import express from "express"
const Conrouter = express.Router(); 
import ContactUsers from "../Model/Contact.model.js";
import sendEmail from "../Whatsaaputility/Email.js";


Conrouter.post("/contact", async (req ,res)=>{
  
  try{ 
    console.log(req.body)
     const { name, email, enquiry, message } = req.body;

    // Create new contact document
    const userContact = new ContactUsers(
        {name : name , 
         email : email , 
         enquiry : enquiry , 
         message : message   
        }
    )
          await sendEmail({
            name,
            email,
            enquiry,
            message
        });
              console.log("Email sent successfully!");

    const newUserContact = await userContact.save()
     res.status(201).json({
        message: "New Contact user contact information saved",
        ContactInfo : newUserContact
  })
}catch(err){
    console.log(err)
    res.status(500).json({
        message:"New contact user info not saved"
    })
}

})

export default Conrouter