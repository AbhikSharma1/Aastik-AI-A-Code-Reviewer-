const aiService = require("../services/ai.service")


module.exports.getReview = async (req, res) => {

    const code = req.body.code;

    if (!code) {
        return res.status(400).send("Prompt is required");
    }

    try {
        const response = await aiService(code);
        res.send(response);
    } catch (err) {
        if (err.status === 429) {
            return res.status(429).send("API quota exceeded. Please check your Groq API key.");
        }
        res.status(500).send("Something went wrong. Please try again.");
    }

}