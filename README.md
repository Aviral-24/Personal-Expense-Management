# Expense Management API

## Project Overview

This project is a full-stack expense management application that helps users track personal or small business spending. It includes a secure backend API for authentication and expense management, and a responsive frontend interface for viewing, adding, editing, and deleting expenses.

## Features

- User registration and login
- JWT-based authentication and protected routes
- Add, edit, and delete expense entries
- View expense lists and expense details
- Secure password hashing with bcrypt
- Clean frontend using React, Vite, and Tailwind CSS

## Technology Stack

### Backend
- Node.js
- Express
- MySQL (using `mysql2`)
- JWT authentication (`jsonwebtoken`)
- Password hashing (`bcryptjs`)
- Environment variables (`dotenv`)
- CORS support (`cors`)

### Frontend
- React
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React icons

### Developer Tools
- ESLint

## Project Structure

- `backend/` - Express API server and database connection
- `frontend/` - React SPA built with Vite

## Installation

### Backend

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```

### Frontend

1. Open a terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## Usage

1. Run the backend server first.
2. Run the frontend application.
3. Open the frontend URL shown by Vite in your browser.
4. Register a new user or log in with an existing account.
5. Add, update, and delete expenses from the dashboard.

## Notes

- Configure your database connection and environment variables in the backend using `.env`.
- Ensure the backend and frontend are using matching API URLs when communicating.
- This project is useful as a learning exercise for full-stack JavaScript development and can be extended with additional financial reporting features.
