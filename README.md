# Ledger Service — Bank Backend API

This is the **Ledger Service** backend — a RESTful API that manages accounts and financial transactions for a banking or fintech system.

🌍 **Live Deployment:**  
https://bank-backend-vdoj.onrender.com/

If you visit the URL, you should see:

```
Ledger Service is up and running
```

---

## 🧠 Overview

The Ledger Service provides:

- Account creation and management
- Financial transaction processing (credit/debit)
- Balance tracking
- Transaction history retrieval
- RESTful API endpoints

This backend can be connected to a frontend app, mobile app, or another microservice.

---

## 📡 Base URL

```
https://bank-backend-vdoj.onrender.com/
```

---

## 🧩 Example API Endpoints

### Accounts

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/accounts`      | Get all accounts  |
| POST   | `/accounts`      | Create account    |
| GET    | `/accounts/{id}` | Get account by ID |
| DELETE | `/accounts/{id}` | Delete account    |

### Transactions

| Method | Endpoint                 | Description             |
| ------ | ------------------------ | ----------------------- |
| GET    | `/transactions`          | Get all transactions    |
| POST   | `/transactions`          | Create transaction      |
| GET    | `/accounts/{id}/balance` | Get account balance     |
| GET    | `/accounts/{id}/history` | Get transaction history |

---

## 🚀 Run Locally

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

### 2️⃣ Install Dependencies

For Node.js:

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file:

```env
PORT=8080
DB_URL=your_database_connection_string
```

### 4️⃣ Start the Server

```bash
npm start
```

---

## 🏗 Deployment

This service is currently deployed on **Render** and automatically builds from the connected repository.

---

## 👨‍💻 Author

**Mohit Kumar**
