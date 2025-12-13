import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Add 'dark' class here to enable dark mode */}
    <div className="dark">
      <App />
    </div>
  </StrictMode>
);

