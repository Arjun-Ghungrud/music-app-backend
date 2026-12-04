# Music App Backend

A simple backend for a music app, built with Node.js, Express and MongoDB.

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Multer for file uploads
- ImageKit for file storage

## Project Structure

```
music-app-backend/
├── src/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── services/
├── .gitignore
├── package.json
└── server.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Arjun-Ghungrud/music-app-backend.git
cd music-app-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root folder and add:

```
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

### 4. Run the server

```bash
node server.js
```

The server will start at `http://localhost:3000`.

## Notes

- Never commit your `.env` file. It is already listed in `.gitignore`.

## Author

Arjun Ghungrud
