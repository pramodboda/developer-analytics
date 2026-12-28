import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import goalRoutes from "./routes/goalRoutes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("v1/api/health", (req,res) => {
    res.json({
        success: true,
        message: "Developer Analytics API App is running"
    })
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`)
})

app.use("v1/api/goals", goalRoutes)