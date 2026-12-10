import Header from './widgets/header/ui/Header';
import Footer from './widgets/footer/ui/Footer';
import Home from './pages/home/ui/Home';
import Advantages from './widgets/advantages/ui/Advantages';
import Certificates from './widgets/certificates/ui/Certificates';
import Directions from './widgets/directions/ui/Directions';

function App() {
  return (
    <>
      <Header />
      <Home />
      <Advantages />
      <Certificates />
      <Directions />
      <Footer />
    </>
  );
}

export default App;