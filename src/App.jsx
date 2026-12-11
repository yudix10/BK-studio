import Header from './widgets/header/ui/Header';
import Footer from './widgets/footer/ui/Footer';
import Home from './pages/home/ui/Home';
import Advantages from './widgets/advantages/ui/Advantages';
import Certificates from './widgets/certificates/ui/Certificates';
import Directions from './widgets/directions/ui/Directions';
import Consultation from './widgets/consultation/ui/Consultation';
import Stats from './widgets/stats/ui/Stats';
import DevelopmentOrder from './widgets/development-order/ui/DevelopmentOrder';

function App() {
  return (
    <>
      <Header />
      <Home />
      <Advantages />
      <Certificates />
      <Directions />
      <Consultation />
      <Stats />
      <DevelopmentOrder/>
      <Footer />
    </>
  );
}

export default App;