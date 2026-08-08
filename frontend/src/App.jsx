import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import SearchUsers from "./pages/SearchUsers";
import FriendRequests from "./pages/FriendRequests";
import Friends from "./pages/Friends";
import Translation from "./pages/Translation";
import AITutor from "./pages/AITutor";;
import VideoCall from "./pages/VideoCall";
function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />
<Route
    path="/profile"
    element={
        <ProtectedRoute>
            <Profile />
        </ProtectedRoute>
    }
/>
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      /><Route
  path="/search"
  element={
    <ProtectedRoute>
      <SearchUsers />
    </ProtectedRoute>
  }
/>
      <Route
  path="/chat"
  element={<Chat />}
/>
<Route
  path="/friends"
  element={
    <ProtectedRoute>
      <Friends />
    </ProtectedRoute>
  }
/>
<Route
  path="/friend-requests"
  element={
    <ProtectedRoute>
      <FriendRequests />
    </ProtectedRoute>
  }
/>
<Route
  path="/chat/:friendUsername"
  element={
    <ProtectedRoute>
      <Chat />
    </ProtectedRoute>
  }
/>
<Route
  path="/translate"
  element={
    <ProtectedRoute>
      <Translation />
    </ProtectedRoute>
  }
/><Route
  path="/ai"
  element={
    <ProtectedRoute>
      <AITutor />
    </ProtectedRoute>
  }
/>
<Route
  path="/video"
  element={
    <ProtectedRoute>
      <VideoCall />
    </ProtectedRoute>
  }
/>
    </Routes>
    
    
  );
}

export default App;