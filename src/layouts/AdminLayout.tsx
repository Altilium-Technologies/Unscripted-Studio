import { Outlet } from 'react-router-dom';
import { Footer } from '../components/common/Footer';
import { Navbar } from '../components/common/Navbar';

export function AdminLayout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
