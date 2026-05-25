# Development Guide - AI Resume Analyzer

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

**Windows:**
```bash
dev-setup.bat
```

**Mac/Linux:**
```bash
chmod +x dev-setup.sh
./dev-setup.sh
```

This will:
- Check Python and Node.js versions
- Create Python virtual environment
- Install all dependencies
- Create .env files (if needed)
- Print instructions for running

### Option 2: Manual Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate      # Mac/Linux
# or
venv\Scripts\activate          # Windows
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

**Frontend (new terminal):**
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

---

## 📚 Development Workflow

### 1. Make Backend Changes

**Example: Add new endpoint**

1. Create route in `backend/app/routes/resume_routes.py`
2. Create service in `backend/app/services/resume_service.py`
3. Define model in `backend/app/models/resume_model.py`
4. Include router in `backend/app/main.py`

**Files update automatically** with uvicorn `--reload`

### 2. Make Frontend Changes

**Example: Add new component**

1. Create component in `frontend/src/components/`
2. Use in a page component
3. Call API service if needed

**Page refreshes automatically** with npm start

### 3. Test API

**Using Swagger UI:**
- Open http://localhost:8000/api/docs
- Try endpoints directly in browser

**Using cURL:**
```bash
curl -X POST http://localhost:8000/api/resume/upload \
  -F "file=@resume.pdf"
```

**Using Axios in frontend:**
```javascript
import { uploadResume } from './services/resumeService';
const result = await uploadResume(file);
```

---

## 🛠️ Common Commands

### Backend Commands

```bash
# Start development server
uvicorn app.main:app --reload

# Start on different port
uvicorn app.main:app --reload --port 8001

# Run tests
pytest

# Format code
black app/

# Check for issues
flake8 app/

# Generate requirements file
pip freeze > requirements.txt
```

### Frontend Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Format code
npm run format

# Install new package
npm install package-name
```

---

## 🗂️ Project File Navigation

### When to modify files:

**Adding a new API endpoint?**
```
1. backend/app/routes/ - Define the HTTP route
2. backend/app/services/ - Implement business logic
3. backend/app/models/ - Define request/response schemas
4. frontend/src/services/ - Add API call function
```

**Adding a new page?**
```
1. frontend/src/pages/ - Create page component
2. frontend/src/App.js - Add routing
3. frontend/src/services/ - Add API calls if needed
```

**Changing configuration?**
```
1. backend/.env - Update environment variables
2. backend/app/config.py - Define new settings (if needed)
3. frontend/.env - Update React app variables (if needed)
```

---

## 🐛 Debugging

### Backend Debugging

**View logs:**
- Check console output from `uvicorn` command
- Add print statements in routes/services
- Use Python debugger:

```python
import pdb; pdb.set_trace()  # Breakpoint
```

**View API requests:**
- Open http://localhost:8000/api/docs
- Make requests and see responses

### Frontend Debugging

**View logs:**
- Open browser DevTools (F12)
- Check Console tab
- Add `console.log()` in components

**Network tab:**
- See all API requests
- Check request/response headers
- Debug CORS issues

**React DevTools:**
- Install React Developer Tools extension
- Inspect component props and state

---

## 📝 Development Best Practices

### Code Style

**Backend (Python):**
- Follow PEP 8
- Use type hints
- Add docstrings to functions
- Use meaningful variable names

**Frontend (JavaScript):**
- Use ES6+ features
- Add JSDoc comments
- Keep components small
- Separate logic from rendering

### File Organization

**Keep files focused:**
- One responsibility per file
- Group related functionality
- Use descriptive names

**Follow established patterns:**
- Routes handle HTTP
- Services handle logic
- Models define data
- Components render UI

### Error Handling

**Backend:**
```python
try:
    # Do something
except ValueError as e:
    raise HTTPException(status_code=400, detail=str(e))
```

**Frontend:**
```javascript
try {
    const data = await uploadResume(file);
} catch (error) {
    console.error('Upload failed:', error);
    setError(error.message);
}
```

---

## 🔗 Adding Dependencies

### Backend - Add Python package

```bash
# Install package
pip install new-package

# Add to requirements.txt
pip freeze > requirements.txt

# Commit
git add requirements.txt
git commit -m "Add new-package for [purpose]"
```

### Frontend - Add JavaScript package

```bash
# Install package
npm install new-package

# This automatically updates package.json
# Commit
git add package.json package-lock.json
git commit -m "Add new-package for [purpose]"
```

---

## 🧪 Testing

### Backend Testing

```bash
# Create test file: backend/tests/test_routes.py
# Run tests
pytest

# Run specific test
pytest tests/test_routes.py::test_upload_resume

# With coverage
pytest --cov=app tests/
```

### Frontend Testing

```bash
# Create test file: frontend/src/__tests__/App.test.js
# Run tests
npm test

# Run in watch mode
npm test -- --watch
```

---

## 📦 Environment Variables

### Backend (.env)

| Variable | Default | Purpose |
|----------|---------|---------|
| `ENVIRONMENT` | `development` | Environment mode |
| `DEBUG` | `True` | Debug logging |
| `MONGODB_URL` | `mongodb://localhost:27017` | Database URL |
| `SECRET_KEY` | `change-this` | JWT secret (important!) |
| `MAX_FILE_SIZE_MB` | `10` | Upload limit |
| `EMBEDDING_MODEL` | `all-MiniLM-L6-v2` | NLP model |

### Frontend (.env)

| Variable | Default | Purpose |
|----------|---------|---------|
| `REACT_APP_API_URL` | `http://localhost:8000` | Backend URL |
| `REACT_APP_ENVIRONMENT` | `development` | Environment mode |

---

## 🚀 Deployment Checklist

Before deploying:

- [ ] Update environment variables for production
- [ ] Set `DEBUG=False` in backend
- [ ] Update `REACT_APP_API_URL` to production backend
- [ ] Run `npm run build` for frontend
- [ ] Test production build locally
- [ ] Check database credentials
- [ ] Ensure all dependencies are in requirements.txt and package.json
- [ ] Run tests one more time

---

## 📞 Getting Help

**Backend Issues:**
- Check `python` and `pip` versions
- Verify virtual environment is activated
- Check `.env` file exists with correct values
- Look at uvicorn console output

**Frontend Issues:**
- Check `node` and `npm` versions
- Clear `node_modules` and reinstall
- Check browser console (F12)
- Verify `.env` file exists

**API Communication:**
- Check CORS settings in `backend/app/main.py`
- Verify backend is running on correct port
- Check `REACT_APP_API_URL` in frontend `.env`
- Look at Network tab in DevTools

---

## 🎓 Next: Phase 2 - Resume Parser

Ready to implement resume parsing? See `PHASE1_SETUP.md` for complete guide.

Key files to create:
- `backend/app/routes/resume_routes.py`
- `backend/app/services/resume_service.py`
- `backend/app/models/resume_model.py`
- `backend/app/utils/file_handler.py`

Let's build! 🚀
