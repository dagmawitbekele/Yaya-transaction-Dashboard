#Yaya Transaction Dashboard
This is a full-stack application built with React (frontend) and NestJS (backend) to display, filter, and analyze transactions from the Yaya API. The app provides a clean dashboard UI with transaction details, analytics, and secure API integration.
	Features
1.	Frontend (React + Vite + TailwindCSS)
- Responsive transaction dashboard, Transaction list view with icons (income vs. expense), Transaction analytics summary
- API integration with backend
- Dark/light mode UI
2.	Backend (NestJS)
-Secure API proxy for Yaya API requests
- Configurable via `.env` file
- CORS enabled for frontend connection
	Installation
 1. Clone the repository
git clone https://github.com/dagmawitbekele/Yaya-transaction-Dashboard.git
cd yaya-dashboard
           2. Setup Backend
cd backend
npm install
                        Create a .env file in backend/ with:
PORT=3000
YAYA_BASE_URL=https://yayawallet.com
YAYA_API_KEY=your_api_key_here
YAYA_API_SECRET=your_api_secret_here
Run backend:
npm run start:dev
3. Setup Frontend
cd ../frontend
npm install
Create .env file in frontend/ with:
VITE_API_URL=http://localhost:3000
Run frontend:
npm run dev
 Demo Video
https://www.loom.com/embed/8434b9ab779c4f98b277e646a338877c?hide_owner=true&hide_share=true&hide_embed_top_bar=true
Screenshots
  

Testing the Solution
Backend: Use Postman or curl to test http://localhost:3000/api/transactions?p=1&q=
Verify it proxies requests to Yaya API correctly
Frontend: Check that transactions load dynamically
Verify income/expense icons, totals, and balance calculation
Test dark/light mode UI

 Assumptions
Transaction Data Format
Each transaction includes fields like:
{
  "id": "123",
  "amount": 250,
  "type": "income",
  "date": "2025-08-20",
  "description": "Payment received"
}
Yaya API Authentication
Handled in YayaAuthService (backend)
Secrets never exposed on frontend
Environment Variables
All keys, secrets, and URLs are stored in .env files
 Problem-Solving Approach
Divide and Conquer
Built backend (NestJS) first to securely fetch data from Yaya API
Then developed frontend to consume backend API
Security Best Practices
API key stored in backend only (not exposed in frontend)
Used .env files for configuration

