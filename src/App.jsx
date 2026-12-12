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

function App() {
  return (
    <>
      <Header />
      <Home />
      <Advantages />
      <Certificates />
      <Directions />
      <Consultation />
      <HeroSlider />
      <Stats />
      <DevelopmentOrder/>
      <CompanyHistory />
      <Footer />
    </>
  );
}

export default App;