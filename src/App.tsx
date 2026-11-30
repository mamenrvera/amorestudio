import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import WeddingWebsite from './pages/projects/WeddingWebsite';
import Invitations from './pages/projects/Invitations';
import Seating from './pages/projects/Seating';
import Album from './pages/projects/Album';
import Guide from './pages/projects/Guide';
import GiftList from './pages/projects/GiftList';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos/wedding-website" element={<WeddingWebsite />} />
          <Route path="/proyectos/invitaciones" element={<Invitations />} />
          <Route path="/proyectos/organizador-mesas" element={<Seating />} />
          <Route path="/proyectos/album" element={<Album />} />
          <Route path="/proyectos/guia-boda" element={<Guide />} />
          <Route path="/proyectos/lista-regalos" element={<GiftList />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}