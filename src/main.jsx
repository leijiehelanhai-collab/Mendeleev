// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

/* * 关键修复 2: 
 * 必须有这一行，否则你所有的卡片都是灰色/白色的方块！
 */
import './index.css'; 

import { Web3Provider } from './contexts/Web3Context.jsx';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> 
      <Web3Provider>
        <App />
      </Web3Provider>
    </BrowserRouter>
  </React.StrictMode>,
);