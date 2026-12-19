const express = require("express");
const router = express.Router();

const { chatWithAI } = require("../controllers/chatbotController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, chatWithAI);

module.exports = router;