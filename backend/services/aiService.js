
const generateTaskDescription = async (taskTitle) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `Write a clear and helpful task description for this task: ${taskTitle}. Keep it short and simple.`
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API response:", data);
            throw new Error(data.error?.message || "Gemini API failed");
        }

        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error("Gemini Error:", error.message);
        throw error;
    }
};

module.exports = { generateTaskDescription };
