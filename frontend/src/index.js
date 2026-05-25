import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

/**
 * React Application Entry Point
 * 
 * This file:
 * 1. Imports the root App component
 * 2. Renders it to the DOM in index.html
 * 3. Sets up the root React tree
 */

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
