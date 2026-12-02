import { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import CreatorProtectedRoute from "./components/CreatorProtectedRoute";

import CreateOneGuest from "./pages/guest/CreateOneGuest";
import GetAllGuests from "./pages/guest/GetAllGuests";
import GetOneGuest from "./pages/guest/GetOneGuest";
import UpdateGuest from "./pages/guest/UpdateGuest";

import CreateEvent from "./pages/events/CreateEvent"
import GetAllEvents from "./pages/events/GetAllEvents"
import GetAllMyEvents from "./pages/events/GetAllMyEvents"
import GetOneEvent from "./pages/events/GetOneEvent"
import GetOneInvite from "./pages/events/GetOneInvite"
import UpdateOneEvent from "./pages/events/UpdateOneEvent"
import AdminDashboard from "./pages/admin/AdminDashboard";
import GetMyInvites from "./pages/events/GetMyInvites";

import { getAllTypes, getAllCategories } from "./services/eventService";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [typeOptions, setTypeOptions] = useState([]);
  const [categoryOptions, setCategoryOptions] = useState([]);

  useEffect(() => {
    async function loadOptions() {
      try {
        const [types, categories] = await Promise.all([
          getAllTypes(),
          getAllCategories(),
        ]);
        setTypeOptions(types.map((t) => t.name));
        setCategoryOptions(categories.map((c) => c.name));
      } catch (err) {
        console.log(err);
      }
    }
    loadOptions();
  }, []);

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        typeOptions={typeOptions}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categoryOptions={categoryOptions}
      />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/guests/create" element={<CreatorProtectedRoute><CreateOneGuest/></CreatorProtectedRoute>}></Route>
        <Route path="/guests" element={<CreatorProtectedRoute><GetAllGuests/></CreatorProtectedRoute>}></Route>
        <Route path="/guests/:guestId" element={<CreatorProtectedRoute><GetOneGuest/></CreatorProtectedRoute>}></Route>
        <Route path="/guests/:guestId/edit" element={<CreatorProtectedRoute><UpdateGuest/></CreatorProtectedRoute>}></Route>

        <Route path="/events/create" element={<CreatorProtectedRoute><CreateEvent/></CreatorProtectedRoute>}></Route>
        <Route
          path="/events"
          element={
            <GetAllEvents
              searchQuery={searchQuery}
              selectedType={selectedType}
              selectedCategory={selectedCategory}
            />
          }
        ></Route>
        <Route
          path="/events/my-events"
          element={
            <CreatorProtectedRoute>
              <GetAllMyEvents
                searchQuery={searchQuery}
                selectedType={selectedType}
                selectedCategory={selectedCategory}
              />
            </CreatorProtectedRoute>
          }
        ></Route>
        <Route path="/events/:eventId" element={<GetOneEvent/>}></Route>
        <Route path="/invites/:inviteId" element={<ProtectedRoute><GetOneInvite/></ProtectedRoute>}></Route>
        <Route path="/invites/my-invites" element={<ProtectedRoute><GetMyInvites/></ProtectedRoute>}></Route>
        <Route path="/events/:eventId/edit" element={<CreatorProtectedRoute><UpdateOneEvent/></CreatorProtectedRoute>}></Route>

        <Route path="/admin" element={<AdminProtectedRoute><AdminDashboard/></AdminProtectedRoute>}></Route>
      </Routes>

      <ToastContainer />
    </div>
  );
}

export default App;
