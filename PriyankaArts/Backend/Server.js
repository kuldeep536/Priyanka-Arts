import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import Galrouter from "./Routes/GalleryRoute.js";
import Conrouter from "./Routes/ContactRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

console.log("Starting backend server...");

// CORS
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://priyanka-arts.vercel.app"
  ]
}));

// Middleware
app.use(express.json());


// Routes
app.use("/api", Galrouter);
app.use("/api", Conrouter);

// Home route
app.get("/", (req, res) => {
  res.send("App running successfully");
});



// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");
    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

export default app;
