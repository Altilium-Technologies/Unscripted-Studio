import { Route, Routes } from 'react-router-dom';
import { useScrollToLocation } from './hooks/useScroll';
import { AdminLayout } from './layouts/AdminLayout';
import { MainLayout } from './layouts/MainLayout';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogDetails } from './pages/BlogDetails';
import { BookingInquiries } from './pages/BookingInquiries';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Pricing } from './pages/Pricing';
import { Services } from './pages/Services';

export default function App() {
  useScrollToLocation();

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/facilities" element={<Services />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route path="/inquiries" element={<BookingInquiries />} />
      </Route>
    </Routes>
  );
}
