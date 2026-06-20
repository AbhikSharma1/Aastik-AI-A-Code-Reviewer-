# Aastik — AI Code Resolver

Aastik is an AI-powered code review tool. You paste your code, click a button, and get a detailed review from an AI that acts like a senior developer with 7+ years of experience.

It points out bugs, bad practices, performance issues, and tells you exactly how to fix them.

---

## What it looks like

- Clean GitHub-style dark UI
- Split view — code editor on the left, AI review on the right
- Iron Man logo because why not
- Works on mobile too with a tab switcher

---

## Tech Stack

**Frontend**
- React + Vite
- react-simple-code-editor (for the code editor)
- Prism.js (syntax highlighting)
- react-markdown + rehype-highlight (renders the AI response)
- Axios

**Backend**
- Node.js + Express
- Groq SDK (LLaMA 3.3 70B model)
- dotenv, cors

---

## How to run it locally

### 1. Clone the repo

```bash
git clone https://github.com/AbhikSharma1/Aastik-AI-A-Code-Reviewer-.git
cd Aastik-AI-A-Code-Reviewer-
```

### 2. Set up the Backend

```bash
cd BackEnd
npm install
```

Create a `.env` file inside `BackEnd/`:

```
GROQ_API_KEY=your_groq_api_key_here
```

Get a free Groq API key from [console.groq.com](https://console.groq.com)

Start the backend:

```bash
node server.js
```

Backend runs on `http://localhost:3000`

### 3. Set up the Frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## How to get a Groq API key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up with any email
3. Go to API Keys → Create API key
4. Paste it in `BackEnd/.env`

It's completely free.

---

## Features

- AI reviews your code like a senior developer
- Spots bugs, security issues, and bad practices
- Suggests cleaner and more efficient code
- Copy code or review with one click
- Clear editor button
- Toast notifications for every action
- Loading skeleton while AI is thinking
- Fully responsive on mobile

---

## Project Structure

```
Aastik-AI-A-Code-Reviewer/
├── BackEnd/
│   ├── src/
│   │   ├── controllers/    ai.controller.js
│   │   ├── routes/         ai.routes.js
│   │   └── services/       ai.service.js
│   ├── server.js
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## Author

Built by [Abhik@1623](https://abhik.kshitizproducts.cloud)
