# BuddyBase

BuddyBase is a secure real-time chat application with end-to-end message encryption.

🚀 Live Demo
[Chat with BuddyBase Now!](https://buddybase.onrender.com)

✨ Key Features

- **Secure Authentication:** User registration and login with JWT
- **Real-Time Messaging:** Powered by Socket.IO
- **End-to-End Encryption:** Messages encrypted using CryptoJS
- **Profile Management:** Custom avatars via Cloudinary
- **Responsive Design:** Works on desktop and mobile

💻 Tech Stack

### Backend
- Node.js & Express
- MongoDB & Mongoose
- Socket.IO for real-time communications
- CryptoJS for message encryption
- JWT for authentication
- Cloudinary for image storage

### Frontend
- React 18
- Vite
- TailwindCSS
- DaisyUI
- Socket.IO Client
- Zustand for state management

📸 Screenshots

### Authentication Flow
<img width="1919" height="1033" alt="image" src="https://github.com/user-attachments/assets/f9e35532-e9b3-4c42-a3e9-f0ed5963445c" />
*User registration with secure form validation*

<img width="1917" height="1035" alt="image" src="https://github.com/user-attachments/assets/ca839f0d-32fe-434f-a517-1c2c7053bd12" />
*Clean and simple login interface*

### Real-Time Chat Interface
<img width="1917" height="1035" alt="image" src="https://github.com/user-attachments/assets/b98e87b8-8345-475e-97f7-66c272ddb45c" />
*Main chat window with conversation history*
<img width="1918" height="1022" alt="image" src="https://github.com/user-attachments/assets/3afbb85d-ae5c-4f12-a184-fe3eb742a115" />
*Real-time message exchange demonstration*

### User Settings & Profile
<img width="1918" height="1022" alt="image" src="https://github.com/user-attachments/assets/c9651ad9-e4a7-4bdb-ac78-d24d32c5a182" />

*Customizable user settings and preferences*

<img width="1903" height="1036" alt="image" src="https://github.com/user-attachments/assets/8970837f-e961-4704-bca8-bde4247b0177" />
*Profile customization with avatar upload*


📂 Project Structure
```
BuddyBase/
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env
│   └── package.json
└── Frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── store/
    │   └── utils/
    ├── .env
    └── package.json
```

🛠️ Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Backend Setup
1. Navigate to Backend folder:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=your_cloudinary_url
```

4. Start the server:
```bash
node src/index.js
```

### Frontend Setup
1. Navigate to Frontend folder:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

4. Start development server:
```bash
npm run dev
```

🔒 Security Features

### Message Encryption
- All messages are encrypted using CryptoJS
- End-to-end encryption ensures message privacy
- Secure key exchange protocol

### Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected API routes

## API Documentation

### Auth Endpoints
- POST `/api/auth/signup` - Register new user
- POST `/api/auth/login` - User login
- GET `/api/auth/logout` - User logout
- PUT `/api/auth/update-profile` - User profile update
- GET `/api/auth/check` - Check Authenticated or not

### Message Endpoints
- GET `/api/messages/users` - Get all users
- GET `/api/messages/:id` - Get message by id
- POST `/api/messages/send/:id` - Send message


## License

ISC

## Contact

Create an issue in the repository for any questions
