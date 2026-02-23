import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import { About, Contact, Experience, Feedbacks, Navbar, Tech, Works, StarsCanvas, Footer } from "./components";
import Portfolio from "./pages/Portfolio";

const ScrollToAnchor = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.substring(1); // Убираем #
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          const offsetTop = element.offsetTop - 100; // Учитываем высоту навбара
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }, 100); // Небольшая задержка для рендеринга компонентов
    }
  }, [location]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToAnchor />
      <Routes>
        <Route
          path='/'
          element={
            <div className='relative z-0 bg-primary'>
              <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
                <Navbar />
              </div>
              <div className='relative z-0'>
                <Contact />
                <StarsCanvas />
              </div>
              <Works />
              <About />
              <Experience />
              <Tech />
              <Footer />
            </div>
          }
        />
        <Route path='/portfolio' element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
