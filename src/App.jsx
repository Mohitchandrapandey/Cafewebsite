import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Public pages
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import FoodDetailsPage from './pages/FoodDetailsPage'
import AboutPage from './pages/AboutPage'
import GalleryPage from './pages/GalleryPage'
import ReservationPage from './pages/ReservationPage'
import ContactPage from './pages/ContactPage'

// Admin pages
import AdminLayout from './admin/AdminLayout'
import OverviewPage from './admin/OverviewPage'
import AdminMenuPage from './admin/AdminMenuPage'
import AdminReservationsPage from './admin/AdminReservationsPage'
import AdminGalleryPage from './admin/AdminGalleryPage'
import AdminSettingsPage from './admin/AdminSettingsPage'
import NotFoundPage from './pages/NotFoundPage'

function PublicLayout() {
  return (<><Navbar /><main className="min-h-screen"><ScrollToTop /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/menu" element={<MenuPage />} />
    <Route path="/food/:id" element={<FoodDetailsPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/gallery" element={<GalleryPage />} />
    <Route path="/reservation" element={<ReservationPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></main><Footer /></>)
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout><ScrollToTop /><OverviewPage /></AdminLayout>} />
      <Route path="/admin/menu" element={<AdminLayout><AdminMenuPage /></AdminLayout>} />
      <Route path="/admin/reservations" element={<AdminLayout><AdminReservationsPage /></AdminLayout>} />
      <Route path="/admin/gallery" element={<AdminLayout><AdminGalleryPage /></AdminLayout>} />
      <Route path="/admin/settings" element={<AdminLayout><AdminSettingsPage /></AdminLayout>} />
      <Route path="*" element={<PublicLayout />} />
    </Routes>
  )
}
