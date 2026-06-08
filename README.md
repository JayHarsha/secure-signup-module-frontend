# Secure Signup / Login Module Frontend

A React frontend for a secure signup and login user interface built with Vite.

This project includes:

- Sign Up form with name, email, and password fields
- Sign In form with email and password fields
- Tabbed UI for toggling between sign up and sign in
- HTTP requests to backend authentication endpoints
- Responsive form styling using CSS

## Features

- `React` functional components with hooks for state management
- `useState` to manage form fields and active tab selection
- `fetch` to send `POST` requests to backend routes:
  - `http://localhost:8080/ecom/auth/signup`
  - `http://localhost:8080/ecom/auth/login`
- Basic client-side form flow for user registration and authentication
- Styled form UI with active tab indicator and inline styles for the image

## Technologies and Skills Used

- React 19
- Vite 7
- JavaScript (ES Modules)
- CSS for layout, form styling, and tab interaction
- HTML via JSX
- React Hooks (`useState`)
- ESLint for code quality
- `@vitejs/plugin-react` for React fast refresh during development
- `react-dom` and `react` for rendering and component structure
- Browser `fetch` API for network requests

## Project Setup

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Notes

- The frontend expects a backend running on `http://localhost:8080`
- Update the API URLs in `src/App.jsx` if your authentication server is on a different host or port
- The project is currently configured as `private: true` in `package.json`

## Folder Structure

- `src/App.jsx` — main signup/login component
- `src/main.jsx` — React root renderer
- `src/index.css` — global styling
- `public/` — static assets

## How to use

1. Start the frontend with `npm run dev`
2. Open the local Vite URL in your browser
3. Use the Sign Up tab to register a new user
4. Use the Sign In tab to log in with existing credentials

If you want, I can also add a short section describing backend setup or environment variables.
