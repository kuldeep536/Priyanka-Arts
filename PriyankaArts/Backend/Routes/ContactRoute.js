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

Conrouter.get("/contact", async (req,res)=>{
    try{
        const userData = await ContactUsers.find(); 
          res.status(200).json({ success: true,
      count: userData.length,
      data: userData})
    }catch(err){
        res.status(500).json({
      success: false,
      message: err.message
    });
    }
})

export default Conrouter;

