# Contact Management System - Frontend

Frontend application for the Contact Management System built with React and Tailwind CSS.

## Features

- Contact form with validation
- Display contacts in a list
- Delete contacts
- Sort contacts by Name, Email, or Date
- Responsive design
- Real-time updates

## Tech Stack

- **Framework:** React.js
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** React useState

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   
   Create a `.env` file in the client directory:
   ```
   VITE_API_URL=http://localhost:5000
   ```
   
   For production, update this to your backend API URL:
   ```
   VITE_API_URL=https://your-backend-api.com
   ```

## Running the Application

### Development Mode:
```bash
npm run dev
```

The application will run on `http://localhost:3000`

### Build for Production:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx
│   │   ├── ContactList.jsx
│   │   ├── ContactItem.jsx
│   │   ├── Input.jsx
│   │   └── Button.jsx
│   ├── config/
│   │   └── api.js          # API configuration
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── .env                    # Environment variables (create this)
```

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000)

Note: Vite requires environment variables to be prefixed with `VITE_` to be exposed to the client-side code.

## Deployment

This frontend can be deployed independently to services like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

Make sure to:
1. Set the `VITE_API_URL` environment variable to your production backend URL
2. Build the application: `npm run build`
3. Deploy the `dist/` folder

## Building for Production

The build command creates an optimized production build in the `dist/` directory:

```bash
npm run build
```

The built files in `dist/` can be served by any static hosting service.

# frontend_CMS_DV
