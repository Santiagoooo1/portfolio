import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CaseStudyTFMPage from './pages/CaseStudyTFMPage';
import CaseStudyTFGPage from './pages/CaseStudyTFGPage';
import DAMProjectsPage from './pages/DAMProjectsPage';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/case-study/tfm" element={<CaseStudyTFMPage />} />
              <Route path="/case-study/tfg" element={<CaseStudyTFGPage />} />
              <Route path="/dam-projects" element={<DAMProjectsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;


