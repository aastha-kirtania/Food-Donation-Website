# ShareFood

**ShareFood** is a platform connecting surplus food from donors directly to receivers and NGOs in need. Our goal is to eliminate food wastage and ensure that nutritious meals reach those who need them most safely and efficiently.

## Features
- **Donor Dashboard**: Post available surplus food, set pickup locations, and track your overall impact.
- **Receiver / NGO Dashboard**: Find available food in your area, claim pickups, and view your history.
- **Urgent Requests ⚡**: A streamlined flow for immediate, time-sensitive food donations to alert NGOs instantly.
- **Secure Authentication**: Role-based access for Donors and Receivers using JWT.

## Tech Stack
- **Frontend**: React, Vite, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or a MongoDB Atlas URI

### 1. Clone the repository
```bash
git clone https://github.com/your-username/ShareFood.git
cd ShareFood
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file based on the example provided:
```bash
cp .env.example .env
```
Update your `.env` file with your secret keys. Then start the backend server:
```bash
npm start
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173` (or the next available port).

## Contributing
Contributions are welcome! Feel free to open an issue or submit a Pull Request.

## License
This project is licensed under the MIT License.
