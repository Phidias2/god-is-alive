// router.jsx
import {
    createBrowserRouter,
  } from "react-router-dom";
  
  import App from './App.jsx';
  import Login from './pages/Login.jsx';
import ProductDetail from "./pages/ProductDetail.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import Page404 from "./pages/NotFound.jsx";
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <App />
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/product",
      element: <ProductDetail />
    },
    {
      path: "/profile",
      element: <UserProfile />
    },
    {
      path: "*",
      element: <Page404 />
    }
  ]);
  
  export default router;
  