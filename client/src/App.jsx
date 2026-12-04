import { Routes, Route } from "react-router-dom";
import MainLayout from "./Shared/MainLayout";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import Categories from "./Components/Categories/Categories";
import Products from "./Components/Products/Products";
import ProductsCategories from "./Components/Products/ProductsCategories";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import ProtectRoute from "./Components/Routes/ProtectRoute";
import Unauthorized from "./Components/Routes/Unauthorized";
import AdminLayout from "./Components/Admin/AdminLayout";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import AdminUsers from "./Components/Admin/AdminUsers";
import AdminCategories from "./Components/Admin/AdminCategories";
import AdminProducts from "./Components/Admin/AdminProducts";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/category/:name" element={<ProductsCategories />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectRoute roles={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="products" element={<AdminProducts />} />
        </Route>
      </Route>
    </Routes>
  );
}