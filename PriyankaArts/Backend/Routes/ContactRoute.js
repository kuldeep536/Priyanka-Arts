import express from "express"
const Conrouter = express.Router(); 
import ContactUsers from "../Model/Contact.model.js";
import sendEmail from "../Email.js";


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


    const newUserContact = await userContact.save()

              await sendEmail({
            name,
            email,
            enquiry,
            message
        });
              console.log("Email sent successfully!");
     res.status(201).json({
        message: "New Contact user contact information saved",
        ContactInfo : newUserContact
  })
}catch(err){
    console.log(err)
    res.status(500).json({
        message:"New contact user info not saved"
    })
} })

// import express from "express";

// Conrouter.post("/contact", async (req, res) => {
//   try {
//     console.log("Received form data:", req.body);

//     const { name, email, enquiry, message } = req.body;

//     // Save data in MongoDB first
//     const userContact = new ContactUsers({
//       name,
//       email,
//       enquiry,
//       message,
//     });

//     const savedContact = await userContact.save();

//     console.log("MongoDB: Contact saved successfully!");

//     // Send email separately
//     try {
//       await sendEmail({
//         name,
//         email,
//         enquiry,
//         message,
//       });

//       console.log("Email sent successfully!");

//     } catch (emailError) {
//       console.error("Email Error:", emailError);
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Enquiry received successfully",
//       ContactInfo: savedContact,
//     });

//   } catch (err) {
//     console.error("BACKEND ERROR:", err);
//     console.error("ERROR STACK:", err.stack);

//     return res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// });



export default Conrouter