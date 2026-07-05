require("dotenv").config();

const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

async function getHealthAdvice(data) {

const prompt = `
You are a healthcare assistant.

Patient Details:
Age: ${data.age}
Weight: ${data.weight}
Blood Sugar: ${data.bloodSugar}
Blood Pressure: ${data.bloodPressure}

Symptoms:
${data.symptoms}

Provide:
1. Health precautions
2. Diet recommendations
3. Exercise recommendations
4. Sleep recommendations
5. Recommended specialist

IMPORTANT:
At the very end write exactly:

SPECIALIZATION: <doctor specialization>

Examples:
SPECIALIZATION: Cardiologist
SPECIALIZATION: Gastroenterologist
SPECIALIZATION: Dermatologist
SPECIALIZATION: Orthopedic

Format response in HTML using:
<h3>, <ul>, <li>, <p>

Do not use markdown.
`;

    const chatCompletion =
        await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
        });

    return chatCompletion.choices[0].message.content;
}

module.exports = {
    getHealthAdvice,
};