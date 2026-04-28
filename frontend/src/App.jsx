import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const AdminLayout = lazy(() => import("./components/layout/AdminLayout.jsx"));
const PublicLayout = lazy(() => import("./components/layout/PublicLayout.jsx"));
const ProtectedRoute = lazy(() => import("./routes/ProtectedRoute.jsx"));
const AdminBookingsPage = lazy(() => import("./pages/AdminBookingsPage.jsx"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage.jsx"));
const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage.jsx"));
const AdminProductsPage = lazy(() => import("./pages/AdminProductsPage.jsx"));
const CataloguePage = lazy(() => import("./pages/CataloguePage.jsx"));
const FavouritesPage = lazy(() => import("./pages/FavouritesPage.jsx"));
const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const MyBookingsPage = lazy(() => import("./pages/MyBookingsPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage.jsx"));

const App = () => (
  <Suspense
    fallback={
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-300">Loading</p>
          <p className="mt-3 text-2xl text-white">Preparing the RaoJewellers experience...</p>
        </div>
      </div>
    }
  >
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/products/:productId" element={<ProductDetailsPage />} />
        <Route path="/login" element={<AdminLoginPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

export default App;
