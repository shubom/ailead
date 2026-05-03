# 🚀 AI Deal Intelligence SaaS Platform

A production-ready, multi-tenant AI-powered CRM designed for agencies and SaaS businesses.

## 🌟 Core Features (All Modules 1-14)
- **AI Sales Core**: Analyze conversations, extract intent, and score deals automatically.
- **Smart Proposals**: Generate beautiful proposals with AI-calculated pricing and scope of work.
- **Advanced Automation**: Schedule follow-ups via Redis queues and use AI to handle client objections.
- **Intelligence Dashboard**: Real-time revenue analytics, win probability tracking, and ghost client recovery.
- **Client Portal**: Public-facing proposal links with integrated Stripe payment processing.

---

## 🛠️ Setup Instructions

### 1. Backend Setup
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your keys (OpenAI, MongoDB, etc.)
4. `npm run dev`

### 2. Frontend Setup
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`

---

## 🔄 The Flow: Verification Checklist

1. **Auth Check**: Signup as a new user. An organization will be created automatically.
2. **Deal Check**: Create a new deal in the Pipeline.
3. **AI Core Check**: Click "AI Analyze Chat" on a deal, paste a transcript, and watch the "AI Win Prob" and status (Hot/Warm) update in real-time.
4. **Intelligence Check**: Visit the "AI Intelligence" tab to see Pricing Strategy and Ghost Client Detection.
5. **Proposal Check**: Generate an AI proposal, view it in the "AI Proposals" tab, and copy the public link.
6. **Payment Check**: Open the public link, accept the proposal, and click "Pay with Stripe".

---

## 📂 Project Structure

- `backend/`: Node.js/Express API with modular controllers, services, and workers.
- `frontend/`: React/Vite SPA with Zustand stores and a high-end Glassmorphism UI.

---

## 🧪 Requirements
- Node.js v16+
- MongoDB (Atlas or Local)
- Redis (For background follow-up jobs)
- OpenAI API Key
- Stripe Account (For payments)
