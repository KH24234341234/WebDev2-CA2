import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Header from "./components/SiteHeader";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import BookingsPage from "./pages/bookingsPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import "./App.css";

const App = () => (
  <BrowserRouter>
    <AuthContextProvider>
      <Header />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/bookings" element={<BookingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthContextProvider>
  </BrowserRouter>
);

export default App;

