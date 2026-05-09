# Multi-Tenant Feature Flag Management System

## Project Overview

This project is a SaaS-style Feature Flag Management System built using Node.js, Express, MongoDB, and React.

The system allows:
- Super Admins to create organizations
- Organization Admins to manage feature flags
- End Users to check whether a feature is enabled for their organization

---

# Tech Stack

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Frontend
- React.js
- Vite
- Axios

---

# Features

## Super Admin
- Create organizations
- View all organizations

## Organization Admin
- Signup
- Create feature flags
- Enable or disable features

## End User
- Check whether a feature is enabled or disabled

---

# Project Structure

feature-flag-system/

├── backend
├── super-admin-app
├── admin-app
└── user-app

---

# API Endpoints

## Authentication

POST /api/auth/signup

POST /api/auth/login

---

## Organizations

POST /api/organizations/create

GET /api/organizations

---

## Feature Flags

POST /api/features/create

GET /api/features/:organizationId

POST /api/features/check

---

# Installation

## Backend

cd backend

npm install

npm run dev

---

## Frontend

### Super Admin App

cd super-admin-app

npm install

npm run dev

### Admin App

cd admin-app

npm install

npm run dev

### User App

cd user-app

npm install

npm run dev

---

# Future Improvements

- JWT protected frontend routes
- Feature flag update/delete
- Better UI/UX
- Deployment
- Role-based frontend navigation

---

# Author

Teja Shree