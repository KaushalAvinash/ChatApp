# ChatApp - Full Stack Real-Time Chat Application

A modern, scalable real-time chat application built with a microservices architecture. Users can authenticate, send messages, upload media, and communicate in real-time using WebSockets.

## 🌟 Features

- **Real-time Messaging** - Instant message delivery using Socket.io
- **User Authentication** - Secure login with OTP verification
- **Media Upload** - Share and upload images/files with Cloudinary integration
- **Microservices Architecture** - Scalable backend with independent services
- **User Profiles** - Create and manage user profiles
- **Message History** - Persistent message storage with MongoDB
- **Responsive UI** - Modern Next.js frontend with TypeScript

## 🛠️ Tech Stack

### Frontend
- **Next.js 14+** - React framework with TypeScript
- **TypeScript** - Type-safe JavaScript
- **React Context** - State management
- **CSS** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **TypeScript** - Type safety
- **Express.js** - Web framework
- **MongoDB** - Database
- **Socket.io** - Real-time communication
- **RabbitMQ** - Message queue
- **Cloudinary** - File storage and management
- **JWT** - Authentication

## 📂 Project Structure

```
ChatApp/
├── backend/
│   ├── chat/                 # Chat microservice
│   │   ├── src/
│   │   ├── config/           # Configuration files (DB, Socket, Cloudinary)
│   │   ├── controllers/      # Business logic
│   │   ├── middlewares/      # Auth & file upload middleware
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API routes
│   │   └── index.ts          # Entry point
│   │
│   ├── user/                 # User microservice
│   │   ├── src/
│   │   ├── config/           # DB, JWT, RabbitMQ config
│   │   ├── controllers/      # User logic
│   │   ├── middleware/       # Auth middleware
│   │   ├── model/            # User schema
│   │   ├── routes/           # API routes
│   │   └── index.ts          # Entry point
│   │
│   └── mail/                 # Email microservice
│       ├── src/
│       ├── consumer.ts       # RabbitMQ consumer
│       └── index.ts          # Entry point
│
├── frontend/                 # Next.js application
│   ├── app/                  # App directory with pages
│   │   ├── chat/            # Chat page
│   │   ├── login/           # Login page
│   │   ├── profile/         # User profile page
│   │   ├── verify/          # OTP verification page
│   │   └── layout.tsx       # Root layout
│   │
│   ├── components/          # React components
│   │   ├── ChatHeader.tsx
│   │   ├── ChatMessages.tsx
│   │   ├── ChatSidebar.tsx
│   │   ├── MessageInput.tsx
│   │   ├── Loading.tsx
│   │   └── VerifyOtp.tsx
│   │
│   ├── context/             # Context API
│   │   ├── AppContext.tsx
│   │   └── SocketContext.tsx
│   │
│   └── public/              # Static assets
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB
- RabbitMQ
- Cloudinary account

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd ChatApp
```

#### 2. Setup Backend Services

##### User Service
```bash
cd backend/user
npm install
```

Create a `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chatapp_user
JWT_SECRET=your_jwt_secret
RABBITMQ_URL=amqp://localhost
```

##### Chat Service
```bash
cd backend/chat
npm install
```

Create a `.env` file:
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/chatapp_chat
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SOCKET_PORT=3000
```

##### Mail Service
```bash
cd backend/mail
npm install
```

Create a `.env` file:
```
RABBITMQ_URL=amqp://localhost
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
```

#### 3. Setup Frontend
```bash
cd frontend
npm install
```

Create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000
```

### Running the Application

#### Start Backend Services (in separate terminals)

**User Service:**
```bash
cd backend/user
npm run dev
```

**Chat Service:**
```bash
cd backend/chat
npm run dev
```

**Mail Service:**
```bash
cd backend/mail
npm run dev
```

#### Start Frontend
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:3000`

## 📡 API Endpoints

### User Service (Port 5000)
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/verify-otp` - Verify OTP
- `GET /users/:id` - Get user profile
- `PUT /users/:id` - Update user profile
- `GET /users` - Get all users

### Chat Service (Port 5001)
- `GET /chats` - Get all chats/conversations
- `POST /chats` - Create new chat
- `GET /chats/:id/messages` - Get messages for a chat
- `POST /chats/:id/messages` - Send a message
- `POST /chats/:id/upload` - Upload media to a message

## 🔌 WebSocket Events

### Emit Events (Client → Server)
- `send_message` - Send a new message
- `typing` - User is typing
- `stop_typing` - User stopped typing
- `join_chat` - Join a chat room

### Listen Events (Server → Client)
- `receive_message` - New message received
- `user_typing` - User is typing notification
- `user_stopped_typing` - User stopped typing
- `online_users` - List of online users

## 🔐 Authentication

The application uses JWT for authentication:
1. User registers/logs in via the User Service
2. Server sends OTP to email
3. User verifies OTP
4. JWT token is issued
5. Token is used for authenticated requests

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.


