import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

router.get("/test", (req, res) => {
    res.send("AI ROUTES WORKING SUCCESSFULLY");
});

router.post("/summarize", async (req, res) => {
    try {
        const { task } = req.body;

        if (!task || task.trim() === "") {
            return res.status(400).json({ 
                message: "Validation Error: 'task' is required." 
            });
        }

        const response = await ai.models.generateContent({
            
            model: "gemini-2.0-flash", 
            
            contents: `Summarize this task in 50 words or less: ${task}`, 
        });


        let aiText = response.text;
        if (!aiText) {
            return res.status(500).json({ 
                message: "AI failed to generate a response." 
            });
        }

        const cleanedSummary = aiText
            .trim()
            .replace(/\s+/g, ' ')
            .slice(0, 300);

        res.json({
            summary: cleanedSummary
        });

    } catch (error) {
        console.error("GEMINI ERROR :", error);
        res.status(500).json({
            message: "AI summary failed",
            error: error.message
        });
    }
});

export default router;