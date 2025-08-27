# Yaya Transaction Dashboard

This is a **full-stack application** built with **React (frontend)** and **NestJS (backend)** to display and analyze transactions from the **Yaya API**.  
The app provides a clean **dashboard UI** with transaction details, analytics, and secure API integration.

---

## 🚀 Features

### 🔹 Frontend (React + Vite + TailwindCSS)
- Responsive transaction dashboard  
- Transaction list view with icons (**income vs. expense**)  
- Transaction analytics summary  
- API integration with backend  
- Dark/Light mode UI  

### 🔹 Backend (NestJS)
- Secure API proxy for Yaya API requests  
- Configurable via `.env` file  
- **CORS enabled** for frontend connection  

---

## ⚙️ Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/dagmawitbekele/Yaya-transaction-Dashboard.git
cd yaya-dashboard
2️⃣ Setup Backend
bash
Copy code
cd backend
npm install
Create a .env file in backend/ with:

env
Copy code
PORT=3000
YAYA_BASE_URL=https://yayawallet.com
YAYA_API_KEY=your_api_key_here
YAYA_API_SECRET=your_api_secret_here
Run backend:

bash
Copy code
npm run start:dev
3️⃣ Setup Frontend
bash
Copy code
cd ../frontend
npm install
Create .env file in frontend/ with:

env
Copy code
VITE_API_URL=http://localhost:3000
Run frontend:

bash
Copy code
npm run dev
🎥 Demo Video
👉 Watch on Loom

📸 Screenshots

<img width="1280" height="719" alt="image" src="[https://github.com/user-attachments/assets/57b5909f-b2e9-4101-878a-e86f16ce6c74](https://github.com/dagmawitbekele/Yaya-transaction-Dashboard/tree/main/frontend/src/assets)/photo_2025-08-27_09-41-01.jpg" />
<img width="417" height="234" alt="image" src="https://github.com/user-attachments/assets/17fb1d0c-2a20-4842-9c05-02d4eeef74f9" />
<img width="477" height="268" alt="image" src="https://github.com/user-attachments/assets/d9191ed6-dd61-4577-a069-5111f104463b" />
<img width="1280" height="719" alt="image" src="https://github.com/user-attachments/assets/a08a06a0-5f60-49d9-9e6e-650f92fcc848" />

🧪 Testing the Solution
Backend

Use Postman or curl to test:

bash
Copy code
http://localhost:3000/api/transactions?p=1&q=
Verify it proxies requests to Yaya API correctly.

Frontend

Check that transactions load dynamically

Verify income/expense icons, totals, and balance calculation

Test Dark/Light mode UI

📌 Assumptions
🔸 Transaction Data Format
Each transaction includes fields like:

json
Copy code
{
  "id": "123",
  "amount": 250,
  "type": "income",
  "date": "2025-08-20",
  "description": "Payment received"
}
🔸 Yaya API Authentication
Handled in YayaAuthService (backend)

Secrets are never exposed on the frontend

🔸 Environment Variables
All keys, secrets, and URLs are stored in .env files

🧠 Problem-Solving Approach
🔹 Divide and Conquer
Built backend (NestJS) first to securely fetch data from Yaya API

Then developed frontend (React) to consume backend API

🔹 Security Best Practices
API key stored in backend only (not exposed in frontend)

Used .env files for configuration

📖 Further Reading
GitHub Markdown Guide

NestJS Documentation

React Documentation
