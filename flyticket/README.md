# FlyTicket

FlyTicket is a full-stack web application designed for managing flight searches, seat selections, and ticket bookings.

## Technologies Used
- **Backend:** Node.js, Express.js
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Database:** MySQL

## Setup Instructions

### 1. Database Setup
- Open your MySQL tool (Workbench, phpMyAdmin, etc.).
- Create a new database named `flyticket`.
- Import the `database.sql` file located in the root directory into your new database.

### 2. Backend Setup
- Navigate to the backend folder: `cd backend`
- Install dependencies: `npm install`
- Create a `.env` file based on `.env.example` and fill in your database credentials.
- Start the server: `npm run dev`

### 3. Frontend Setup
- Navigate to the frontend folder.
- Open `index.html` using a local server (e.g., VS Code Live Server).
- Ensure the `API` constant in `js/main.js` and `js/booking.js` matches your backend URL (default: `http://localhost:5000/api`).

## Admin Credentials
To access the management panel at `/admin/login.html`:
- **Username:** admin
- **Password:** admin.123

## Key Features
- **Real-time Search:** Filter flights by origin, destination, and date.
- **Interactive Seat Map:** Visual seat selection with real-time availability updates.
- **Admin Dashboard:** Comprehensive tools to create, edit, or delete flights.
- **Safety Logic:** Prevention of past-date bookings and overlapping flight schedules.
- **Secure Access:** Protected admin routes using JWT middleware.

## Author
**Osman Yürekliaslan** - Computer Engineering Student  
