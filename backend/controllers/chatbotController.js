
const Task = require("../models/Task");

const chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question."
            });
        }

        // Get tasks belonging to the logged-in user
        const tasks = await Task.find({
            user: req.user.id
        });

        const taskInformation = tasks.map(task => ({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            deadline: task.deadline
        }));

        const prompt = `
You are TaskFlow AI, a friendly productivity assistant.

Your responsibilities:
1. Answer users' questions about their tasks.
2. Suggest which tasks they should complete first.
3. Break large tasks into smaller steps.
4. Give deadline management suggestions.
5. Provide productivity tips.
6. Give clear and practical answers.

Use the user's actual task information when answering.
Never invent task information.
If information is unavailable, explain that clearly.
Do not reveal information about other users.

User's tasks:
${JSON.stringify(taskInformation, null, 2)}

User's question:
${message}

Give a helpful and easy-to-understand answer.
`;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini Error:", data);

            return res.status(500).json({
                success: false,
                message: "AI service failed. Please try again."
            });
        }

        const answer =
            data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!answer) {
            throw new Error("No response received from Gemini.");
        }

        res.status(200).json({
            success: true,
            answer: answer
        });

    } catch (error) {
        console.error("Chatbot Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to process your question."
        });
    }
};

module.exports = { chatWithAI };
