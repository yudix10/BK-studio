import Header from './widgets/header/ui/Header';
import Footer from './widgets/footer/ui/Footer';

function App() {
  return (
    <>
      <Header />
      <main style={{ minHeight: '60vh' }}>
        {/* Здесь позже будет содержимое сайта */}
      </main>
      <Footer />
    </>
  );
}

export default App;