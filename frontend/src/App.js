import React from 'react';
import './App.css';

/**
 * Main App Component
 * 
 * This is the root component of the React application.
 * It will contain routing and layout for the entire app.
 * 
 * Component Structure (to be built in Phase 6):
 * - Header/Navigation
 * - Routing with React Router
 * - Pages (Home, Upload, Dashboard, Results)
 * - Footer
 */

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🤖</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Resume Analyzer</h1>
            </div>
            <nav className="flex space-x-4">
              <button className="text-gray-600 hover:text-gray-900">Home</button>
              <button className="text-gray-600 hover:text-gray-900">Upload</button>
              <button className="text-gray-600 hover:text-gray-900">Dashboard</button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Resume Analysis
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Analyze your resume, get AI suggestions, and match with jobs
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Upload Resume
            </button>
            <button className="bg-gray-200 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Features Section (Placeholder) */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">📄</div>
            <h3 className="text-lg font-semibold mb-2">Parse Resume</h3>
            <p className="text-gray-600">Extract key information from PDF/DOCX files</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold mb-2">Match Jobs</h3>
            <p className="text-gray-600">Find the best job matches using AI</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">✨</div>
            <h3 className="text-lg font-semibold mb-2">Get Suggestions</h3>
            <p className="text-gray-600">Receive AI-powered improvement tips</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400">
            © 2024 AI Resume Analyzer. Built with ❤️ using React & FastAPI
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
