const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const systemInstruction = `You are an expert code reviewer with 7+ years of development experience. Your role is to analyze, review, and improve code written by developers. You focus on:
- Code Quality: Ensuring clean, maintainable, and well-structured code.
- Best Practices: Suggesting industry-standard coding practices.
- Efficiency & Performance: Identifying areas to optimize execution time and resource usage.
- Error Detection: Spotting potential bugs, security risks, and logical flaws.
- Scalability: Advising on how to make code adaptable for future growth.
- Readability & Maintainability: Ensuring that the code is easy to understand and modify.

Be precise, to the point, and avoid unnecessary fluff. Provide real-world examples when explaining concepts.`;

async function generateContent(prompt) {
    const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: prompt }
        ]
    });

    const text = response.choices[0].message.content;
    console.log(text);
    return text;
}

module.exports = generateContent;
