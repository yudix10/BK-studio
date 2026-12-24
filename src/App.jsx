import { HashRouter, Routes, Route } from 'react-router-dom';

import Header from './widgets/header/ui/Header';
import Footer from './widgets/footer/ui/Footer';

import Home from './pages/home/ui/Home';
import Advantages from './widgets/advantages/ui/Advantages';
import Certificates from './widgets/certificates/ui/Certificates';
import Directions from './widgets/directions/ui/Directions';
import Consultation from './widgets/consultation/ui/Consultation';
import Stats from './widgets/stats/ui/Stats';
import DevelopmentOrder from './widgets/development-order/ui/DevelopmentOrder';
import HeroSlider from './pages/heroslider/ui/HeroSlider';
import CompanyHistory from './widgets/company-history/ui/CompanyHistory';
import Contacts from './pages/contacts/ui/Contacts';

function HomePage() {
  return (
    <>
      <Home />
      <Advantages />
      <Certificates />
      <Directions />
      <Consultation />
      <HeroSlider />
      <Stats />
      <DevelopmentOrder />
      <CompanyHistory />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;