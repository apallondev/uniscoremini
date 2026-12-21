import { createBrowserRouter } from "react-router-dom";
import Landing from "./pages/landing/Landing";
import UserLayout from "./layouts/UserLayout";
import UserDashboard from "./pages/user/UserDashboard";
import Login from "./auth/Login";
import Register from "./auth/Register";
import NotFound from "./pages/NotFound";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersReyting from "./pages/user/UsersReyting";
import UserProfile from "./pages/user/UserProfile";
import AdminUser from "./pages/admin/AdminUser";


export const router = createBrowserRouter([
    { path: '/', element: <Landing /> },
    { path: 'login', element: <Login /> },
    { path: 'register', element: <Register /> },
    {
        path: 'user', element: <UserLayout />,
        children: [
            { path: 'dashboard', element: <UserDashboard /> },
            { path: 'reyting', element: <UsersReyting /> },
            { path: 'profile', element: <UserProfile /> },

        ]
    },
    {
        path: 'admin', element: <AdminLayout />,
        children: [
            { path: 'dashboard', element: <AdminDashboard /> },
            { path: 'users', element: <AdminUser /> }
        ]
    },
    { path: '*', element: <NotFound /> }
])