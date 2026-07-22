# 🤖 GenAI-Based Resume Enhancer

An AI-powered career assistant that helps users optimize their resumes, analyze job descriptions, identify skill gaps, and prepare for interviews using **Google Gemini AI**. Built with the **MERN Stack**, the application provides secure authentication, AI-generated interview reports, and ATS-friendly resume generation.

---

## 🌐 Live Demo

**Frontend:**  
[https://genai-resume-enhancer.vercel.app](https://genai-resume-enhancer.vercel.app)

**Backend API:**  
[https://genai-resume-enhancer.onrender.com](https://genai-resume-enhancer.onrender.com)

> **Note:** The backend is hosted on Render's free tier and may take **30–60 seconds** to respond on the first request if it has been inactive.

---

## 🛠 Tech Stack

| Layer | Technology |
|------------|------------|
| **Frontend** | React.js, Vite, React Router DOM, SASS, Axios |
| **Backend** | Node.js, Express.js, REST APIs |
| **Database** | MongoDB, Mongoose |
| **AI Engine** | Google Gemini AI |
| **Authentication** | JWT (JSON Web Tokens), bcrypt.js |
| **File Handling** | Multer (Resume Upload), pdf-parse (PDF Parsing) |
| **PDF Generation** | Puppeteer |
| **Validation** | Zod |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## ✨ Features

### 🔐 Authentication & Security
- User Registration & Login with JWT Authentication
- Secure Token-Based Session Management
- Token Blacklisting for Logout Security
- Password Hashing with bcrypt.js

### 📄 Resume Management
- Upload Resume in PDF format
- AI-Powered Resume Analysis & Feedback
- ATS-Optimized Resume Generation
- Resume PDF Export & Download

### 🎯 Job Matching & Analysis
- Job Description Analysis with AI
- Skill Gap Detection & Recommendations
- ATS Score Evaluation

### 💬 Interview Preparation
- AI-Generated Interview Questions based on Resume & Job Description
- Interview History & Report Saving
- View & Review Previous Interview Reports

### 📱 User Experience
- Fully Responsive UI Design
- Clean & Modern Interface
- Intuitive Navigation with React Router

---

## 📂 Project Structure

```
GenAI-Based-Resume-Enhancer/
│
├── Frontend/                    # React + Vite Frontend
│   ├── src/
│   │   ├── components/          # Reusable UI Components
│   │   ├── context/             # React Context (Auth, State)
│   │   ├── features/            # Feature Modules
│   │   ├── hooks/               # Custom React Hooks
│   │   ├── routes/              # Route Configuration
│   │   └── utils/               # Utility Functions & API Calls
│   │
│   ├── public/                  # Static Assets
│   ├── index.html               # Entry HTML
│   ├── vite.config.js           # Vite Configuration
│   ├── eslint.config.js         # ESLint Configuration
│   └── package.json             # Frontend Dependencies
│
├── Backend/                     # Node.js + Express Backend
│   ├── src/
│   │   ├── config/              # Database & App Configuration
│   │   ├── controllers/         # Request Handlers
│   │   ├── middleware/          # Auth & Error Middleware
│   │   ├── models/              # Mongoose Models
│   │   ├── routes/              # API Route Definitions
│   │   ├── services/            # Business Logic & AI Services
│   │   ├── utils/               # Helper Functions
│   │   └── validators/          # Zod Validation Schemas
│   │
│   ├── server.js                # Server Entry Point
│   ├── .env.example             # Environment Variables Template
│   └── package.json             # Backend Dependencies
│
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **Backend/** folder with the following variables:

```env
# Database Connection
MONGO_URI=mongodb://localhost:27017/interview-ai

# JSON Web Token Secret
JWT_SECRET=your_jwt_secret_here

# Google Gemini API Key
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key_here
```

### How to get the API Keys:

| Variable | Source |
|----------|--------|
| `MONGO_URI` | [MongoDB Atlas](https://www.mongodb.com/atlas) — Create a free cluster |
| `JWT_SECRET` | Any strong random string (e.g., use `openssl rand -hex 32`) |
| `GOOGLE_GENAI_API_KEY` | [Google AI Studio](https://aistudio.google.com/app/apikey) — Generate a free API key |

---

## 🚀 Local Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Google Gemini API Key

### 1️⃣ Clone Repository

```bash
git clone https://github.com/nayanjani120-cpu/GenAI-Based-Resume-Enhancer.git
cd GenAI-Based-Resume-Enhancer
```

### 2️⃣ Backend Setup

```bash
cd Backend
npm install
```

Create the `.env` file (see Environment Variables section above), then:

```bash
npm run dev
```

The backend server will start on `http://localhost:3000`

### 3️⃣ Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

---

## 🔄 Application Workflow

```
┌─────────────────────────────────────────────────────┐
│                  User Registration                   │
│                  & Authentication                    │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│              Upload Resume (PDF)                     │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│           Enter Job Description                      │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│          AI Resume Analysis (Gemini)                 │
│    • Resume Feedback & Suggestions                   │
│    • Skill Gap Detection                             │
│    • ATS Score Evaluation                            │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│       AI Interview Question Generation               │
│    • Role-Specific Questions                         │
│    • Technical & Behavioral Questions                │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│         ATS-Optimized Resume Generation              │
│    • Download as PDF                                 │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│         Save & View Interview Reports                │
└─────────────────────────────────────────────────────┘
```

---

## 📸 Screenshots

> Screenshots will be added after deployment.

---

## 🚀 Future Enhancements

- 📊 AI Resume Scoring with detailed metrics
- 📝 Cover Letter Generator
- 🤖 Mock Interview Chatbot with real-time feedback
- 📂 Resume Version Management
- 🔗 LinkedIn Profile Analysis
- 🌐 Multi-language Resume Support
- 👩‍💼 Admin Dashboard with analytics

---

## 🙏 Acknowledgments

This project was built while learning from the Full Stack GenAI tutorial by **Ankur Prajapati** and has been customized for learning and portfolio purposes.

---

## 👨‍💻 Author

**Nayan Jani**

- GitHub: [nayanjani120-cpu](https://github.com/nayanjani120-cpu)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
