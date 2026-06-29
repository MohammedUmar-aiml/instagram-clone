// Import required packages
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const postRoutes = require("./routes/postRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

// Load environment variables from .env
dotenv.config();

// Connect to the database
connectDB();

// Create the Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
// Test Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Instagram Clone Backend is Running 🚀"
    });
});

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});