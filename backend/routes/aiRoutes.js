
const express = require("express");
const router = express.Router();

const { generateDescription } = require("../controllers/aiController");

router.post("/generate", generateDescription);

console.log("AI Routes Loaded");

module.exports = router;
