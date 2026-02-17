# Smart Event Booking System

A premium, full-stack event booking platform built with the MERN stack (MySQL, Express, React, Node.js).

## 🚀 Features

- **Immersive UI**: Parallax effects, glassmorphism, and smooth Framer Motion animations.
- **Event Discovery**: Search and filter events by location and date.
- **Booking System**: Interactive booking flow with real-time seat availability logic (Backend).
- **Admin Dashboard**: manage events and view analytics.

## 🛠 Tech Stack

- **Frontend**: React (Vite), Tailwind CSS v4, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.js, MySQL.

## 📦 Installation & Setup

### 1. Database Setup (Required for Backend)
1. Ensure you have MySQL installed and running.
2. Create a database named `event_booking`.
3. Run the SQL script located at `server/event_booking.sql` to create tables and seed data.
4. Create a `.env` file in the `server` directory with your DB credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=event_booking
   ```

### 2. Backend Setup
```bash
cd server
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The client will start on `http://localhost:5173`.

## ⚠️ Demo Mode
By default, the **Frontend** is configured to use **Mock Data** to demonstrate the UI/UX without requiring a complex database setup immediately. 
To connect to the real backend:
1. Open `client/src/pages/Home.jsx`, `Events.jsx`, etc.
2. Replace the `MOCK_EVENTS` constant with API calls using `fetch` or `axios` to `http://localhost:5000/api/events`.

## 🎨 Design Philosophy
The application follows a "Cyberpunk-Premium" aesthetic with dark modes, neon accents, and fluid interactions to provide a modern user experience.
