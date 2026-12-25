import express from "express"
const Conrouter = express.Router(); 
import mongoose from "mongoose";
import ContactUsers from "../Model/Contact.model.js";
import sendEmail from "../Email.js";



Conrouter.post("/contact", async (req, res) => {
  try {
    console.log("Received form data:", req.body);

    const { name, email, enquiry, message } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required"
      });
    }

    // Save contact in MongoDB
    const userContact = new ContactUsers({
      name,
      email,
      enquiry,
      message
    });

console.log("Contact saved successfully!");
// console.log("MongoDB ID:", newUserContact._id);
console.log("Database:", mongoose.connection.name);

    const savedContact = await userContact.save();

console.log("Contact saved successfully!");
console.log("MongoDB ID:", savedContact._id);
console.log("Database:", mongoose.connection.name);
    console.log("MongoDB: Contact saved successfully!");
    console.log("Saved Contact ID:", savedContact._id);

    // Send email separatelyA
    try {
      await sendEmail({
        name,
        email,
        enquiry,
        message
      });

      console.log("Email sent successfully!");
    } catch (emailError) {
      console.error("Email failed:", emailError.message);
    }

    // Return success even if email fails
    return res.status(201).json({
      success: true,
      message: "Contact information saved successfully",
      ContactInfo: savedContact
    });

  } catch (err) {
    console.error("Contact saving error:", err);

    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

export default Conrouter;

// Conrouter.post("/contact", async (req ,res)=>{
  
//   try{ 
//     console.log(req.body)
//      const { name, email, enquiry, message } = req.body;

//     // Create new contact document
//     const userContact = new ContactUsers(
//         {name : name , 
//          email : email , 
//          enquiry : enquiry , 
//          message : message   
//         }
//     )

//        console.log(userContact)
//     const newUserContact = await userContact.save()

//               await sendEmail({
//             name,
//             email,
//             enquiry,
//             message
//         });
//               console.log("Email sent successfully!");
//      res.status(201).json({
//         message: "New Contact user contact information saved",
//         ContactInfo : newUserContact
//   })
// }catch(err){
//     console.log(err)
//     res.status(500).json({
//         message:"New contact user info not saved"
//     })
// } })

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



// export default Conrouter