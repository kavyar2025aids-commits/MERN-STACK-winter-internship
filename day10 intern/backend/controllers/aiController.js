import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateSummary = async (req, res) => {
    try {
        const { description } = req.body;
        if (!description) return res.status(400).json({ message: "Description is required" });

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Summarize this task in one short sentence: ${description}`,
        });

        res.status(200).json({ summary: response.text });
    } catch (error) {
        console.error('AI Error:', error);
        res.status(500).json({ message: 'Failed to generate summary' });
    }
};