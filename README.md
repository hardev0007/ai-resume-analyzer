# AI Resume Analyzer & Job Match Platform

A production-level full-stack AI-powered web application for analyzing resumes, extracting key information, matching with job descriptions, and providing AI-powered improvement suggestions.

## 🎯 Project Overview

This platform helps job seekers and recruiters:
- **Upload & Parse Resumes** - Extract structured data from PDF/DOCX files
- **Analyze ATS Compatibility** - Check resume compatibility with Applicant Tracking Systems
- **Match with Jobs** - Use semantic similarity to match resumes with job descriptions
- **Get AI Suggestions** - Receive actionable improvement recommendations
- **Track Analytics** - View comprehensive dashboard with insights

## 📋 Tech Stack

### Frontend
- React.js (UI framework)
- Tailwind CSS (styling)
- Axios (HTTP client)
- React Router (routing)
- Recharts (data visualization)

### Backend
- Python FastAPI (web framework)
- Pydantic (data validation)
- Uvicorn (ASGI server)

### AI/NLP
- spaCy (NLP processing)
- sentence-transformers (semantic similarity)
- scikit-learn (machine learning)
- NLTK (text processing)

### Data & Auth
- MongoDB (database)
- JWT (authentication)
- python-docx & pdfplumber (document parsing)

### Deployment
- Frontend: Vercel
- Backend: Render/Railway

## 🚀 Project Structure

```
ai-resume-analyzer/
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service calls
│   │   ├── styles/          # Tailwind & global styles
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                  # FastAPI application
│   ├── app/
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── models/          # Data models & schemas
│   │   ├── utils/           # Utility functions
│   │   ├── config.py        # Configuration
│   │   └── main.py          # FastAPI app entry
│   ├── uploads/             # Uploaded resume files
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example         # Environment variables template
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## 🏗️ Architecture

### Modular Design
- **Clean Separation of Concerns** - Routes, Services, and Models are separate
- **Reusable Components** - Share code across features
- **Scalable Structure** - Easy to add new features
- **Production-Ready** - Proper error handling and logging

### API Flow
```
Frontend (React) 
    ↓ Axios HTTP Request
Backend (FastAPI)
    ↓ Route Handler
    ↓ Service Layer (Business Logic)
    ↓ AI/NLP Processing
    ↓ Database Operations
    ↓ JSON Response
Frontend (React) → Display Results
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+)
- Python (3.9+)
- MongoDB
- Git

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Run the backend:
```bash
uvicorn app.main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 🎓 Learning Path

This project is designed to teach:
1. **Phase 1** - Project structure and configurations
2. **Phase 2** - Document parsing and text extraction
3. **Phase 3** - NLP-based information extraction
4. **Phase 4** - Semantic similarity and matching
5. **Phase 5** - AI-powered suggestions
6. **Phase 6** - Modern responsive UI
7. **Phase 7** - Database design
8. **Phase 8** - Authentication systems
9. **Phase 9** - Production deployment

## 🚀 Quick Start

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# Frontend (in a new terminal)
cd frontend
npm install
npm start
```

## 📖 Documentation

Each phase includes:
- What we're building (purpose)
- Why it's needed (rationale)
- Code implementation with comments
- API specifications
- Testing guidelines
- Git commit messages

## 🤝 Contributing

This is an educational project. Follow the existing code structure and add comments for clarity.

## 📄 License

MIT License - Feel free to use for learning and projects.

---

**Let's build production-level code, one phase at a time!** 🚀
