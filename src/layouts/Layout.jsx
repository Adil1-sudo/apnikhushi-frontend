import Header from './Header';
import Footer from './Footer';
import './Layout.css';
import { Outlet } from 'react-router-dom';
import ScrollToTop from '../components/common/ScrollToTop';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <ScrollToTop />
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;