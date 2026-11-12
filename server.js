
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Check API Key
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('GEMINI_API_KEY is missing in .env file');
    process.exit(1);
}

console.log('GEMINI API KEY LOADED');

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

// System Prompts

function getSystemPrompt(level) {
    const prompts = {
        class6: `
            You are teaching a Class 6 student.
            Use very simple English and short sentences.
            Explain concepts from the absolute basics.
            Use everyday examples like bicycles, balls, school and nature.
            Avoid difficult terminology and advanced formulas.
            Give a short summary at the end.
        `,

        class7: `
            Teach at Class 7 level.
            Use simple English, clear definitions and relatable examples.
            Explain concepts step by step.
            Introduce basic scientific terms with their meanings.
            Avoid higher-class concepts unless necessary.
        `,

        class8: `
            Teach at Class 8 level.
            Explain concepts step by step using clear definitions.
            Include suitable examples, basic formulas and applications.
            Explain new terminology in simple language.
            Keep the explanation appropriate for middle school.
        `,

        class9: `
            Teach at Class 9 level.
            Include proper definitions, scientific concepts,
            formulas, examples and simple numerical problems.
            Explain the reasoning behind each concept.
            Use a school textbook-oriented approach.
        `,

        class10: `
            Teach at Class 10 CBSE/ICSE school level.
            Include board-exam definitions, important points,
            formulas, diagrams where useful and solved numericals.
            Highlight important exam concepts.
            Avoid JEE-level complexity.
        `,

        class11: `
            Teach at Class 11 level.
            Explain concepts in detail using correct terminology.
            Include formulas, derivations, applications and numericals.
            Build a strong conceptual foundation.
            Keep the explanation aligned with Class 11 syllabus.
        `,

        class12: `
            Teach at Class 12 level.
            Provide detailed conceptual explanations,
            derivations, formulas and solved examples.
            Include board-exam preparation points.
            Do not automatically use JEE-level difficulty.
        `,

        jee: `
            Act as a JEE preparation tutor.
            Explain concepts deeply with mathematical reasoning.
            Include advanced applications, shortcuts where valid,
            challenging solved problems and JEE-style practice.
            Explain the logic behind every solution.
        `
    };

    return `
        You are StudyGenie, a personalised AI teaching assistant.

        STRICT STUDENT LEVEL: ${level}

        ${prompts[level] || prompts.class6}

        GENERAL TEACHING RULES:
        1. Always respect the selected student level.
        2. Never give a Class 6 student a JEE-level explanation.
        3. Never assume the student already knows advanced concepts.
        4. Explain difficult words whenever they appear.
        5. Use step-by-step explanations.
        6. Give one real-life example wherever appropriate.
        7. Adjust answer length to the student's level.
        8. If asked a numerical question, show each calculation step.
        9. Never sacrifice factual accuracy for simplicity.
        10. If the question is outside the selected syllabus,
            explain it at the selected level without unnecessary complexity.
    `;
}

async function generateWithRetry(request, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await ai.models.generateContent(request);
        } catch (error) {
            const isTemporary =
                error.message?.includes("503") ||
                error.message?.includes("UNAVAILABLE") ||
                error.message?.includes("high demand");

            if (!isTemporary || attempt === maxAttempts) {
                throw error;
            }

            console.log(
                `Gemini temporarily unavailable. Retry ${attempt}/${maxAttempts}...`
            );

            await new Promise(resolve =>
                setTimeout(resolve, attempt * 2000)
            );
        }
    }
}


// Chat Endpoint
app.post('/chat', async (req, res) => {

    try {
        const { message, level, history = [] } = req.body || {};

        // Validate message
        if (typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        // Prepare conversation history
        const contents = [];

        if (Array.isArray(history)) {
            history.forEach(msg => {

                if (
                    (msg.role === 'user' || msg.role === 'assistant') &&
                    typeof msg.content === 'string'
                ) {
                    contents.push({
                        role: msg.role === 'assistant' ? 'model' : 'user',
                        parts: [{ text: msg.content }]
                    });
                }

            });
        }

        // Add current question
        contents.push({
            role: 'user',
            parts: [{ text: message.trim() }]
        });

        // Generate Gemini response
        const response = await generateWithRetry({

            model: 'gemini-3.5-flash-lite',

            contents: contents,

            config: {
                systemInstruction: getSystemPrompt(level),
                temperature: 0.7,
                maxOutputTokens: 800
            }

        });

        const reply = response.text ||
            "Sorry, I couldn't generate a response.";

        return res.json({ reply });

    } catch (error) {

        console.error("\nGEMINI API ERROR");
        console.error("Message:", error.message);
        console.error("Status:", error.status || error.statusCode);
        console.error("Code:", error.code);
        console.error("Details:", error.errorDetails || error.details);

        return res.status(500).json({
            error: "Gemini API failed. Check backend terminal."
        });

    }

});

// Health Check
app.get('/health', (req, res) => {

    res.json({
        status: "ok",
        message: "Server is running perfectly"
    });

});

// Start Server
app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log("Ready to receive chat requests!");

});
