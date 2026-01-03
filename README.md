# FinalCount - Life Expectancy Calculator

A full-stack MERN application that calculates and displays how many days a user has left to live based on their birthdate and estimated life expectancy.

## Features

- User authentication with JWT
- Personal dashboard with life expectancy countdown
- Profile management
- Customizable view (Days/Weeks/Months/Years)
- Motivational quotes
- Responsive design with TailwindCSS

## Tech Stack

- Frontend: React, TailwindCSS
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT

## Project Structure

```
finalcount/
├── client/           # React frontend
└── server/           # Node.js backend
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   # Install backend dependencies
   cd server
   npm install

   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. Create a `.env` file in the server directory by copying the example and filling in values:
   ```bash
   cp server/.env.example server/.env
   # then edit server/.env and set a strong JWT_SECRET before running in production
   ```

4. Start the development servers:
   ```bash
   # Start backend (from server directory)
   npm run dev

   # Start frontend (from client directory)
   npm start
   ```

## License

MIT
