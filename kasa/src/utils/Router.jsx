import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Logement from '../pages/Logement';
import APropos from '../pages/APropos';
import Header from '../components/Header';
import Footer from '../components/Footer';
import logements from '../data/logements.json';
import NotFound from '../components/NotFound';

function Router() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home logements={logements} />} />
          <Route path="/logement/:id" element={<Logement logements={logements} />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default Router;
