# SkillSwap — Peer-to-Peer Credit-Based Skill Exchange Platform (MERN Stack)

**Developed by:** Harsh Verma  
**Course & Roll No.:** [MCA 202510116100103]  

**SkillSwap** is a full-stack peer-to-peer learning web application built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**. It enables students to teach skills they know and learn new skills from peers using a **virtual credit economy** instead of money.

---

## Key Features

1. **Credit-Based Learning Economy:**
   - Every new user receives **10 free starter credits** upon registration.
   - Learners spend credits to book 1-on-1 sessions and earn credits by mentoring other students.
2. **Certificate Proof Upload & Verification:**
   - Mentors upload certificates or work proofs (handled via **Multer**) when publishing a skill.
   - Learners can inspect the mentor's certificate directly before booking a session.
3. **3-Step Session Booking & Transfer Workflow:**
   - **Step 1 (`Pending`):** Learner sends a session request (duplicate requests are locked automatically).
   - **Step 2 (`Accepted`):** Mentor accepts the request and shares a meeting link/schedule.
   - **Step 3 (`Completed`):** Learner marks the session complete and submits a 1–5 star rating, automatically transferring credits from learner to mentor.
4. **Live Credit Passbook:**
   - Tracks joining bonuses, credits earned (`+`), and credits spent (`-`) in a clean transaction history table.
5. **Role-Based Admin Moderation Panel:**
   - Dedicated Admin console (`admin@skillswap.com`) to inspect certificates, remove spam listings, and manage registered users.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Axios, Custom CSS
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), Bcryptjs, Multer
- **Database:** MongoDB & Mongoose ODM

---

## Project Folder Structure

```text
skillswap/
├── client/          # React.js Frontend Application
│   ├── src/
│   │   ├── api/         # Axios instance & interceptors
│   │   ├── components/  # Reusable UI components (Navbar, SkillCard, ProtectedRoute)
│   │   ├── context/     # AuthContext for global user & credit state
│   │   └── pages/       # Home, Login, Register, Dashboard, Profile, MyRequests, AdminPanel
└── server/          # Node.js & Express Backend API
    ├── config/          # MongoDB connection
    ├── controllers/     # Auth, Skill, Request & Admin business logic
    ├── middleware/      # JWT auth protection & Multer file upload
    ├── models/          # Mongoose schemas (User, Skill, Request)
    └── routes/          # RESTful API endpoints