# Yaya Transaction Dashboard

This is a **full-stack application** built with **React (frontend)** and **NestJS (backend)** to display and analyze transactions from the **Yaya API**.  
The app provides a clean **dashboard UI** with transaction details, analytics, and secure API integration.


![image alt](https://github.com/dagmawitbekele/Yaya-transaction-Dashboard/blob/40177a6b57d700901e85c0267da4124060e52c0f/frontend/src/assets/photo_2025-08-27_09-41-01.jpg)
![image alt](https://github.com/dagmawitbekele/Yaya-transaction-Dashboard/blob/40177a6b57d700901e85c0267da4124060e52c0f/frontend/src/assets/photo_2025-08-27_09-42-41.jpg)

![image alt](https://github.com/dagmawitbekele/Yaya-transaction-Dashboard/blob/39d9995a8451c8170644ea70a311a359b7ca8863/frontend/src/assets/photo_2025-08-26_14-41-58.jpg)
---
Demo video
https://www.loom.com/embed/8434b9ab779c4f98b277e646a338877c?hide_owner=true&hide_share=true&hide_embed_top_bar=true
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
used .env files for configration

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

## 📸 Project Screenshot

![Yaya Transaction Dashboard](./frontend/src/assets/photo_2025-08-27_09-41-01.jpg)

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

