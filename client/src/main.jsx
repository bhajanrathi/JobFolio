import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import { JobContextProvider } from './context/JobContext.jsx';
import App from './App.jsx'
import './index.css';
import { AuthContextProvider } from './context/AuthContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <JobContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </JobContextProvider>
    </AuthContextProvider>
  </StrictMode>,
)
