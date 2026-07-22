# Investment Dashboard

A fullstack investment and finance tracking dashboard.

## Features

- **Dashboard Overview**: View portfolio summary, profit/loss, and financial overview
- **Investment Portfolio**: Track stocks, bonds, crypto, funds, real estate, and other investments
- **Financial Transactions**: Record income, expenses, and transfers
- **Interactive Charts**: Visualize portfolio allocation and income vs expenses
- **Authentication**: Secure login/register with JWT tokens

## Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- RESTful API

### Frontend
- React 18
- Vite
- React Router
- Recharts (for data visualization)
- Axios

## Project Structure

```
investment-dashboard/
├── backend/
│   ├── config/         # Database configuration
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   ├── server.js       # Entry point
│   └── .env.example    # Environment variables template
└── frontend/
    ├── src/
    │   ├── components/ # Reusable components
    │   ├── pages/      # Page components
    │   ├── services/   # API services
    │   ├── context/    # React context
    │   └── App.jsx     # Main app component
    └── index.html
```

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret

5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview data

### Investments
- `GET /api/investments` - Get all investments
- `POST /api/investments` - Create investment
- `PUT /api/investments/:id` - Update investment
- `DELETE /api/investments/:id` - Delete investment

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

## License

MIT
