import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

/**
 * Bootstraps the React application by rendering the root component <App />
 * into the HTML element with id 'root'. The app is wrapped in <StrictMode>
 * to enable additional checks and warnings during development.
 *
 * @function
 * @see {@link https://reactjs.org/docs/strict-mode.html|React StrictMode Docs}
 */
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
    );
