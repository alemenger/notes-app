#!/usr/bin/env bash

echo "Installing backend dependencies..."
cd backend
npm install

echo "Installing frontend dependencies..."
cd ../frontend
npm install

echo "Starting backend..."
cd ../backend
npm run start:dev &

echo "Starting frontend..."
cd ../frontend
npm run dev &