require("dotenv").config();
const express = require("express");
const chatbotRoutes = require("./routes/chatbotRoutes");
const cors = require("cors");
const connectDB = require("./config/db");
const aiRoutes = require("./routes/aiRoutes");
const dotenv = require("dotenv");
// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
console.log("TASKFLOW UPDATED SERVER STARTED");

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
    next();
});

// Connect MongoDB
connectDB().catch((error) => {
    console.error("Database connection error:", error);
    process.exit(1);
});

// Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/chatbot", chatbotRoutes);
console.log("Chatbot routes loaded successfully");
console.log("Registered routes:", 
    chatbotRoutes.stack.map(route => ({
        path: route.route.path,
        methods: route.route.methods
    }))
);
app.post("/test-chatbot", (req, res) => {
    res.json({
        success: true,
        message: "Chatbot route is working!"
    });
});
// Default route
app.get("/test-chatbot", (req, res) => {
    console.log("TEST CHATBOT ROUTE ACCESSED");

    res.status(200).json({
        success: true,
        message: "Test chatbot route working!"
    });
});
// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
