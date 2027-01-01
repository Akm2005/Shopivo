import { Route, Routes } from "react-router-dom";
import AdminLayout from "./components/admin/AdminLayout";
import Storefront from "./pages/Storefront";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminListPage from "./pages/admin/AdminListPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Storefront />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminListPage section="products" />} />
        <Route path="orders" element={<AdminListPage section="orders" />} />
        <Route path="customers" element={<AdminListPage section="customers" />} />
        <Route path="analytics" element={<AdminListPage section="analytics" />} />
      </Route>
      <Route path="*" element={<Storefront />} />
    </Routes>
  );
}
