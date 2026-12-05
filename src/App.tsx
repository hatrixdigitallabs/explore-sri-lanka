import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider, useI18n } from './i18n';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// Route-level code splitting keeps the first load small on mobile data.
const Destinations = lazy(() => import('./pages/Destinations'));
const DestinationDetail = lazy(() => import('./pages/DestinationDetail'));
const MapPage = lazy(() => import('./pages/MapPage'));
const GuidesList = lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuidesList })));
const GuideDetail = lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuideDetail })));
const ItinerariesList = lazy(() => import('./pages/Itineraries').then((m) => ({ default: m.ItinerariesList })));
const ItineraryDetail = lazy(() => import('./pages/Itineraries').then((m) => ({ default: m.ItineraryDetail })));
const Planner = lazy(() => import('./pages/Planner'));
const Budget = lazy(() => import('./pages/Budget'));
const Currency = lazy(() => import('./pages/Currency'));
const Favourites = lazy(() => import('./pages/Favourites'));

function ScrollToTop() {
  const { pathname } = useLocation();
  // Braces matter: newer Chromium returns a Promise from scrollTo, which React
  // would otherwise treat as an effect cleanup and crash on.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Loading() {
  const { t } = useI18n();
  return <div className="container empty">{t('common.loading')}</div>;
}

export default function App() {
  return (
    <I18nProvider>
      {/* HashRouter: deep links work on GitHub Pages without server rewrites. */}
      <HashRouter>
        <ScrollToTop />
        <Header />
        <main id="main">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetail />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/guides" element={<GuidesList />} />
              <Route path="/guides/:id" element={<GuideDetail />} />
              <Route path="/itineraries" element={<ItinerariesList />} />
              <Route path="/itineraries/:id" element={<ItineraryDetail />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/tools/budget" element={<Budget />} />
              <Route path="/tools/currency" element={<Currency />} />
              <Route path="/favourites" element={<Favourites />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </HashRouter>
    </I18nProvider>
  );
}
