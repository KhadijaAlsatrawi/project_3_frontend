import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";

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

import CreateOneEvent from "./pages/events/CreateOneEvent"
import GetAllEvents from "./pages/events/GetAllEvents"
import GetAllMyEvents from "./pages/events/GetAllMyEvents"
import GetOneEvent from "./pages/events/GetOneEvent"
import GetOneInvite from "./pages/events/GetOneInvite"
import UpdateOneEvent from "./pages/events/UpdateOneEvent"
import AdminDashboard from "./pages/admin/AdminDashboard";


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

        <Route path="/events/create" element={<ProtectedRoute><CreateOneEvent/></ProtectedRoute>}></Route>
        <Route path="/events" element={<ProtectedRoute><GetAllEvents/></ProtectedRoute>}></Route>
        <Route path="/events/my-events" element={<ProtectedRoute><GetAllMyEvents/></ProtectedRoute>}></Route>
        <Route path="/events/:eventId" element={<ProtectedRoute><GetOneEvent/></ProtectedRoute>}></Route>
        <Route path="/invites/:inviteId" element={<ProtectedRoute><GetOneInvite/></ProtectedRoute>}></Route>
        <Route path="/events/:eventId/edit" element={<ProtectedRoute><UpdateOneEvent/></ProtectedRoute>}></Route>

        <Route path="/admin" element={<ProtectedRoute><AdminDashboard/></ProtectedRoute>}></Route>
                                               

      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
