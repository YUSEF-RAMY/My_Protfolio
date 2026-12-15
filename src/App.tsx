import { useEffect, useState } from 'react';
import Layout from './components/layout/Layout';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/layout/CustomCursor';
import ScrollProgress from './components/layout/ScrollProgress';
import { ToastProvider } from './components/ui/Toast';
import emailjs from '@emailjs/browser';
import Home from './pages/Home';
import AllCertificates from './pages/AllCertificates';

emailjs.init("BV0ubTE9MvHPLFu49");

function getRoute() {
  const h = window.location.hash.replace(/^#/, '');
  if (h === '/certificates' || h === 'certificates') return 'certificates';
  return 'home';
}

function App() {
  const [route, setRoute] = useState<'home' | 'certificates'>(getRoute);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <ToastProvider>
      <CustomCursor />
      <Layout>
        <Navbar />
        <ScrollProgress />
        {route === 'certificates' ? <AllCertificates /> : <Home />}
        <Footer />
      </Layout>
    </ToastProvider>
  );
}

export default App;
