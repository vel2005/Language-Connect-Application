# 🌐 Language Connect

**Language Connect** is a full-stack language learning and communication platform that allows users to connect with other learners, communicate through real-time chat and video calls, translate messages between languages, and receive AI-powered grammar assistance.

The application combines **social communication + AI + language translation + real-time video communication** in a single platform.

---

## 🚀 Features

### 🔐 Authentication & Security

* User registration and login
* JWT-based authentication
* Password encryption using BCrypt
* Protected backend APIs
* User profile management
* CORS configuration

### 👥 User & Friend Management

* View user profiles
* Find other language learners
* Send friend requests
* Manage connections
* Communicate with connected users

### 💬 Real-Time Chat

* Real-time messaging using WebSocket
* STOMP-based communication
* Messages delivered instantly
* User-specific chat subscriptions
* Persistent message storage in MySQL

### 📹 Video Calling

* Browser-based camera and microphone access
* Peer-to-peer video communication using WebRTC
* Audio communication
* SDP offer/answer exchange
* ICE candidate exchange
* WebSocket used for WebRTC signaling
* Local and remote video streams

### 🌍 Language Translation

* Translate text between supported languages
* Select source language
* Select target language
* Dynamic translation through backend API
* Translation results displayed directly in the UI

### 🤖 AI Language Tutor

* Integrated with Google Gemini AI
* Grammar correction
* Sentence improvement
* AI-generated explanations
* Dynamic responses based on user input
* Helps users improve their language skills

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* JavaScript
* CSS
* Axios
* React Router
* STOMP.js
* WebRTC

## Backend

* Java
* Spring Boot
* Spring Security
* JWT
* Spring Web
* Spring WebSocket
* STOMP
* REST APIs
* JPA / Hibernate
* Lombok
* BCrypt

## Database

* MySQL

## External Services

* Google Gemini API
* Translation API

---

# 🏗️ Architecture

```text
                    LANGUAGE CONNECT
                           |
             +-------------+-------------+
             |                           |
             v                           v
       React Frontend             Spring Boot Backend
             |                           |
       +-----+------+            +-------+-------+
       |     |      |            |       |       |
      REST  STOMP  WebRTC       REST  Security   AI
       |     |      |            |       |       |
       |     |      |            |      JWT    Gemini
       |     |      |            |       |
       +-----+------+            +-------+
             |                           |
             +-------------+-------------+
                           |
                           v
                         MySQL
```

---

# 📂 Project Structure

```text
Language-Connect-Application/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/languageconnect/backend/
│   │       │       │
│   │       │       ├── config/
│   │       │       │   ├── SecurityConfig.java
│   │       │       │   ├── CorsConfig.java
│   │       │       │   └── WebSocketConfig.java
│   │       │       │
│   │       │       ├── controller/
│   │       │       │   ├── AuthController.java
│   │       │       │   ├── UserController.java
│   │       │       │   ├── FriendController.java
│   │       │       │   ├── ChatController.java
│   │       │       │   ├── VideoCallController.java
│   │       │       │   ├── TranslationController.java
│   │       │       │   └── AIController.java
│   │       │       │
│   │       │       ├── service/
│   │       │       │   ├── AuthService.java
│   │       │       │   ├── UserService.java
│   │       │       │   ├── FriendService.java
│   │       │       │   ├── TranslationService.java
│   │       │       │   └── GeminiService.java
│   │       │       │
│   │       │       ├── entity/
│   │       │       ├── repository/
│   │       │       ├── dto/
│   │       │       └── security/
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Translation.jsx
│   │   │   ├── AITutor.jsx
│   │   │   └── VideoCall.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── userService.js
│   │   │   ├── translationService.js
│   │   │   └── aiService.js
│   │   │
│   │   ├── socket/
│   │   │   └── websocket.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

# ⚙️ Prerequisites

Make sure the following are installed:

* Java 17+
* Node.js
* npm
* Maven
* MySQL
* Git

---

# 🗄️ Database Setup

Create the MySQL database:

```sql
CREATE DATABASE language_connect;
```

Configure the backend in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/language_connect
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

# 🔑 Gemini API Configuration

The AI Tutor uses the Gemini API.

Do **not** place the API key directly inside Java source code.

Use an environment variable:

```properties
gemini.api.key=${GEMINI_API_KEY}
```

Then configure your environment:

```text
GEMINI_API_KEY=your_api_key
```

Make sure sensitive files and credentials are included in `.gitignore`:

```gitignore
.env
application-local.properties
*.key
```

**Never commit API keys, passwords, or JWT secrets to GitHub.**

---

# ▶️ Running the Backend

Open a terminal:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will run on:

```text
http://localhost:8080
```

---

# ▶️ Running the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

---

# 🔌 API Endpoints

## Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

## Users

```text
GET /api/users
GET /api/users/profile
```

## Friends

```text
GET /api/friends
POST /api/friends/request
```

## Translation

```text
POST /api/translate
```

Example request:

```json
{
  "text": "Hello, how are you?",
  "source": "en",
  "target": "ta"
}
```

Example response:

```json
{
  "translatedText": "வணக்கம், எப்படி இருக்கிறீர்கள்?"
}
```

## AI Tutor

```text
POST /api/ai/correct
```

The backend receives the user's text and sends it to Gemini to generate a dynamic language-learning response.

---

# 💬 WebSocket Communication

The application uses **STOMP over WebSocket** for real-time communication.

### WebSocket Connection

```text
ws://localhost:8080/ws
```

### Chat

Client sends messages to:

```text
/app/chat
```

Users subscribe to:

```text
/topic/chat/{username}
```

### Video Signaling

Video signaling messages are sent to:

```text
/app/video
```

Users receive video signaling messages from:

```text
/topic/video
```

---

# 📹 WebRTC Video Calling

Video calls use **WebRTC** for peer-to-peer communication.

The process is:

```text
User A
  |
  | Create SDP Offer
  v
Spring Boot WebSocket
  |
  | Send Offer
  v
User B
  |
  | Create SDP Answer
  v
Spring Boot WebSocket
  |
  | Send Answer
  v
User A
  |
  v
WebRTC Peer Connection
  |
  +-------- Video --------+
  |                       |
  +-------- Audio --------+
```

WebSocket is used only for **signaling**.

WebRTC handles the actual peer-to-peer:

* Video
* Audio
* Media streams

The application exchanges:

* SDP Offers
* SDP Answers
* ICE Candidates

---

# 🤖 Gemini AI Tutor

The AI Tutor provides dynamic language assistance using Gemini.

For example, a user can enter:

```text
I am go to school yesterday.
```

The AI can return:

```text
Correct sentence:

I went to school yesterday.

Explanation:

"Went" is the past tense of "go", so it should be
used because the sentence refers to yesterday.
```

Unlike a predefined/dummy response system, the response is generated dynamically by the AI model.

---

# 🌍 Translation Flow

```text
User enters text
       |
       v
Select Source Language
       |
       v
Select Target Language
       |
       v
React Frontend
       |
       v
Spring Boot API
       |
       v
Translation Service
       |
       v
Translated Text
       |
       v
React UI
```

---

# 🔐 Security

The application uses Spring Security for backend security.

Implemented security features include:

* JWT authentication
* BCrypt password hashing
* Protected endpoints
* CORS configuration
* Authentication-based access
* Environment-based API credentials

---

# 🧪 Testing

### REST APIs

You can test backend APIs using:

* Postman
* Browser Developer Tools

### WebSocket

When the connection succeeds, the browser console displays:

```text
Connected to WebSocket
```

Video signaling can be monitored using:

```text
Video Signal:
{
    sender: "...",
    receiver: "...",
    type: "offer"
}
```

---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

* Full-stack application development
* React
* Spring Boot
* REST API development
* MySQL
* Spring Security
* JWT authentication
* BCrypt
* WebSocket
* STOMP
* WebRTC
* Peer-to-peer communication
* AI API integration
* Gemini API
* Translation API
* CORS
* Asynchronous communication
* Client-server architecture

---

# 🚀 Future Enhancements

Planned improvements include:

* AI-powered pronunciation evaluation
* Voice-based language practice
* AI conversation partner
* Language learning progress tracking
* Personalized learning recommendations
* Online/offline status
* Call notifications
* Screen sharing
* Improved video-call controls
* Cloud deployment
* Docker support
* Mobile application

---

# 📸 Screenshots

Create a `screenshots` folder:

```text
screenshots/
├── login.png
├── register.png
├── dashboard.png
├── chat.png
├── translation.png
├── ai-tutor.png
└── video-call.png
```

Add screenshots to the README:

```markdown
## Screenshots

### Login

![Login](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Translation

![Translation](screenshots/translation.png)

### AI Tutor

![AI Tutor](screenshots/ai-tutor.png)

### Video Call

![Video Call](screenshots/video-call.png)
```

---

# 📌 Project Highlights

### Real-Time Communication

WebSocket + STOMP provides instant messaging and WebRTC signaling.

### Peer-to-Peer Video Calling

WebRTC establishes direct audio/video communication between users.

### AI-Powered Learning

Gemini dynamically analyzes user input and provides grammar corrections and explanations.

### Multi-Language Support

The translation feature helps users communicate across different languages.

### Secure Backend

Spring Security, JWT, and BCrypt provide authentication and password protection.

---



---

# ⭐ Conclusion

**Language Connect** brings together language learning and social communication by combining:

```text
React
   +
Spring Boot
   +
MySQL
   +
JWT
   +
WebSocket
   +
WebRTC
   +
Translation API
   +
Gemini AI
```

The project demonstrates how modern full-stack technologies, real-time communication, WebRTC, and generative AI can be integrated into a single practical application.
