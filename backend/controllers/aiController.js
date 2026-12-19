
const { generateTaskDescription } = require("../services/aiService");

const generateDescription = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const description = await generateTaskDescription(title);

        return res.status(200).json({
            success: true,
            message: "AI description generated successfully",
            description
        });

    } catch (error) {
        console.error("AI Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
            details: error.cause?.message || "Check backend terminal"
        });
    }
};

module.exports = { generateDescription };
