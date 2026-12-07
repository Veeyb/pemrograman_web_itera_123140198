import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import { Home } from './pages/Home/Home';
import { Stats } from './pages/Stats/Stats';
import './App.css';

/**
 * Komponen utama aplikasi dengan konfigurasi React Router dan BookProvider.
 */
export function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <div className="app-shell">
          <header className="app-header">
            <div className="app-header__inner">
              <div className="app-brand">
                <h1>Manajemen Buku Pribadi</h1>
                <p>Catat buku yang dimiliki, sedang dibaca, dan ingin dibeli</p>
              </div>
              <nav className="app-nav" aria-label="Navigasi utama">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link--active' : ''}`
                  }
                >
                  Koleksi
                </NavLink>
                <NavLink
                  to="/stats"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link--active' : ''}`
                  }
                >
                  Statistik
                </NavLink>
              </nav>
            </div>
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </BookProvider>
  );
}

export default App;
