import React from 'react';
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './index.css'
import ShopContactProvider from './context/ShopContact.jsx';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ShopContactProvider >
      <App />
    </ShopContactProvider>
  </BrowserRouter>,
)
