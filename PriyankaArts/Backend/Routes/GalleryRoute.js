import express from "express"
let Galrouter = express.Router(); 
import ArtCollection from "../Model/Gellerymodel.js";

// Galrouter.get("./api/artwork", async (req,res)=>{
     
//     try{
//         const response  = await ArtCollection.find(); 
//         res.status(200).json(response) 
//     }catch(error){
//         console.log(error); 

//         res.status(500).json({
//             message: error.message
//         })
//     }
// })

// READ ALL ARTWORKS
Galrouter.get("/artwork", async (req, res) => {
  try {
    const artworks = await ArtCollection.find();

    res.status(200).json({
      success: true,
      count: artworks.length,
      data: artworks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default Galrouter;