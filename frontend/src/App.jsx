import { Route, Routes, BrowserRouter } from "react-router";

import MainWrapper from "./layouts/MainWrapper"
import Index from "./views/core/Index";
import Detail from "./views/core/Detail";
import Search from "./views/core/Search";
import Category from "./views/core/Category";
import About from "./views/pages/About";
import Contact from "./views/pages/Contact";
import Register from "./views/auth/Register";
import Login from "./views/auth/Login";
import Logout from "./views/auth/Logout";
import ForgotPassword from "./views/auth/ForgotPassword";
import CreatePassword from "./views/auth/CreatePassword";
import Dashboard from "./views/dashboard/Dashboard";
import Posts from "./views/dashboard/Posts";
import AddPost from "./views/dashboard/AddPost";
import EditPost from "./views/dashboard/EditPost";
import Comments from "./views/dashboard/Comments";
import Notifications from "./views/dashboard/Notifications";
import Profile from "./views/dashboard/Profile";
import PrivateRoute from "./layouts/PrivateRoute";

function App() {
  return (
    <>
      <BrowserRouter>
        <MainWrapper>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/:slug/" element={<Detail />} />
            <Route path="/category/:slug/" element={<Category />} />
            <Route path="/search/" element={<Search />} />

            {/* Authentication */}
            <Route path="/register/" element={<Register />} />
            <Route path="/login/" element={<Login />} />
            <Route path="/logout/" element={<Logout />} />
            <Route path="/forgot-password/" element={<ForgotPassword />} />
            <Route path="/create-password/" element={<CreatePassword />} />

            {/* Dashboard */}
           
            <Route path="/dashboard/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/posts/" element={<PrivateRoute><Posts /></PrivateRoute>} />
            <Route path="/add-post/" element={<PrivateRoute><AddPost /></PrivateRoute>} />
            <Route path="/edit-post/:id/" element={<PrivateRoute><EditPost /></PrivateRoute>} />
            <Route path="/comments/" element={<PrivateRoute><Comments /></PrivateRoute>} />
            <Route path="/notifications/" element={<PrivateRoute><Notifications /></PrivateRoute>} />
            <Route path="/profile/" element={<PrivateRoute><Profile /></PrivateRoute>} />


            {/* Pages */}
            <Route path="/about/" element={<About />} />
            <Route path="/contact/" element={<Contact />} />
          </Routes>
        </MainWrapper>
      </BrowserRouter>
    </>
  )

}

export default App