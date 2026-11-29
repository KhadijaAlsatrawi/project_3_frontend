import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import CreateOneGuest from "./pages/guest/CreateOneGuest";
import GetAllGuests from "./pages/guest/GetAllGuests";
import GetOneGuest from "./pages/guest/GetOneGuest";
import UpdateGuest from "./pages/guest/UpdateGuest";



function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/guests/create" element={<ProtectedRoute><CreateOneGuest/></ProtectedRoute>}></Route>
        <Route path="/guests" element={<ProtectedRoute><GetAllGuests/></ProtectedRoute>}></Route>
        <Route path="/guests/:guestId" element={<ProtectedRoute><GetOneGuest/></ProtectedRoute>}></Route>
        <Route path="/guests/:guestId/edit" element={<ProtectedRoute><UpdateGuest/></ProtectedRoute>}></Route>

      </Routes>
    </div>
  );
}

export default App;
