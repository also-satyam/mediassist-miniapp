import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

if (window.Telegram?.WebApp) {
  window.Telegram.WebApp.expand();
}

createRoot(document.getElementById('root')).render(
  <App />
)

if (window.Telegram?.WebApp) {
  const tg = window.Telegram.WebApp;
  tg.expand();
  tg.setHeaderColor("#0f172a");
  tg.setBackgroundColor("#0f172a");
}