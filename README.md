# Authentication App (Frontend)

A simple React-based authentication app that connects to the freeapi.app backend.
This project demonstrates basic authentication flows such as register, login, profile, and logout using modern frontend tools.

---

## Features

* User registration
* User login
* Profile page with current user data
* Logout functionality
* Token-based authentication using JWT
* API integration with Axios
* UI styled with Tailwind CSS

---

## Tech Stack

* React
* React Router DOM
* Axios
* Tailwind CSS

---

## API

This project uses the backend from:
https://api.freeapi.app/

### Endpoints

* POST /users/register
* POST /users/login
* GET /users/current-user
* POST /users/logout

---

## Setup

1. Clone the repository

```bash
git clone repo-url
cd auth-app
```

2. Install dependencies

```bash
npm install
```

3. Run the project

```bash
npm run dev
```

---

## Authentication Flow

1. User registers or logs in
2. Token is stored in localStorage
3. Token is sent in request headers
4. Profile data is fetched using the token
5. Logout clears the token and redirects to login

---

## Project Structure

```
src/
  pages/
    Login.jsx
    Register.jsx
    Profile.jsx

  App.jsx
  main.jsx
```

---

## Notes

* This is a frontend-only project
* Backend is handled by freeapi.app
* Make sure the token is stored and sent correctly

---

## Future Improvements

* Protected routes
* Refresh token handling
* Edit profile feature
* Deployment

---

## Author

Akhtar Raza
