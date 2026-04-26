# Notes App

Full-stack notes application built to demonstrate backend architecture, API design, and full data flow from client to database.

## Tech Stack

- Backend: NestJS, Prisma, SQLite
- Frontend: React, Vite, TypeScript

## Requirements

- Node.js (v18+ recommended)
- npm

##  Setup
> All commands should be executed from the project root unless specified otherwise.
> Run backend and frontend in separate terminals.
> Make sure you are in the correct directory before running each command.

### 1. Clone the repository

```bash
git clone https://github.com/hirelens-challenges/Mendoza-4e17f4.git
cd Mendoza-4e17f4
```

### 2. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```
### 3. Setup environment variables

Create a .env file inside the backend folder with:

DATABASE_URL="file:./dev.db"

### 4. Setup database (Prisma)

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### 5. Run the backend

```bash
cd backend
npm run start:dev
```

### 6. Run the frontend (in a new terminal)

From the project root:

```bash
cd frontend
npm run dev
``` 
> Make sure the backend is running in a separate terminal.

## URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

##  Preview
![App Screenshot](./screenshot.png)

## Features
- Create notes
- Edit notes
- Delete notes
- Archive / Unarchive notes
- View active and archived notes

## Technical Decisions

- Used a layered architecture (controllers / services) to separate concerns
- Prisma ORM for database access and schema management
- SQLite for simplicity and quick setup
- Environment variables for database configuration


