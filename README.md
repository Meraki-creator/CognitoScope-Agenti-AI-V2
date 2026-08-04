# 🧠 CognitoScope

An AI-powered Cognitive Intelligence Assessment Platform that analyzes how users think, reason, and learn through personalized assessments.

Unlike traditional quizzes that only provide scores, CognitoScope generates a detailed cognitive profile including strengths, growth areas, learning style, and confidence using AI and Retrieval-Augmented Generation (RAG).

---

## 🚀 Live Demo

🌐 Frontend: https://cognito-scope.vercel.app

⚙️ Backend: https://cognitoscope.onrender.com

---

## ✨ Features

- 🧠 AI-generated assessment questions
- 📊 Personalized cognitive intelligence reports
- 📚 Retrieval-Augmented Generation (RAG)
- 🔍 Semantic search using embeddings
- 📄 Downloadable PDF reports
- ⚡ Modern responsive UI
- ☁️ Cloud deployment

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js

### AI & RAG
- Google Gemini
- LangChain
- Google Embeddings
- Memory Vector Store

### Deployment
- Vercel
- Render

---

## 🏗 Project Architecture

```
User
      │
      ▼
React Frontend
      │
      ▼
Express Backend
      │
      ▼
LangChain
      │
      ▼
Retriever (RAG)
      │
      ▼
Memory Vector Store
      │
      ▼
Google Gemini
      │
      ▼
Cognitive Intelligence Report
      │
      ▼
PDF Download
```

---

## 🔄 Workflow

1. User selects an interest and knowledge level.
2. AI generates three personalized assessment questions.
3. User submits responses.
4. LangChain retrieves relevant knowledge using RAG.
5. Google Gemini analyzes the responses.
6. A personalized cognitive report is generated.
7. User can download the report as a PDF.

---

## 📁 Project Structure

```
CognitoScope/
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── rag/
│   ├── knowledge/
│   └── server.js
│
├── src/
│   ├── pages/
│   ├── components/
│   ├── assets/
│   └── App.jsx
│
├── public/
└── README.md
```

---

## 🧠 Why CognitoScope?

Traditional assessment platforms mainly evaluate correct answers.

CognitoScope focuses on understanding **how users think**, generating explainable AI-powered cognitive insights instead of simple scores.

---

## 🔮 Future Enhancements

- User authentication
- Dashboard with previous reports
- Adaptive questioning
- Voice-based cognitive assessment
- Analytics and visual insights
- Multi-language support
