# To-Do Manager

A simple **To-Do Manager** web app with:
- Signup / Login
- User profile (view + edit)
- Task creation and status management
- Local Node.js API backend

## Tech Stack
- Frontend: HTML/CSS/JS (static pages)
- Backend: Node.js + Express
- Data storage: `data/users.json`

## Project Structure
- `server.js` - Express API (actions: signup, login, getUserDetails, updateProfile)
- `data/users.json` - Stored users
- `home page/home.html` - Main task manager UI (includes profile sidebar)
- `js/config.js` - Sets `APPS_SCRIPT_WEB_APP_URL` for API calls

## Run Locally
1. Install dependencies
   ```bash
   npm install
   ```
2. Start the server
   ```bash
   npm start
   ```
3. Open the app in your browser:
   - `index.html` (login/signup gateway)
   - After login, the app redirects to the home page.

Backend runs at:
- `http://localhost:3001/api`

## Notes
- This repo currently uses a local backend (`server.js`) instead of Google Apps Script.
- Profile loading depends on the `usernameOrEmail` URL query parameter.

## Troubleshooting
### Profile shows “User not found”
- Ensure you logged in successfully via `index.html` and that the redirect includes `usernameOrEmail`.
- Make sure your user exists in `data/users.json`.

