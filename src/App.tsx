import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider, useI18n } from './i18n';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineNote } from './components/OfflineNote';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { ScrollProgress } from './lib/motion';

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
const Credits = lazy(() => import('./pages/Credits'));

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
  return (
    <div className="container empty loading" role="status">
      <span className="loader" aria-hidden />
      <span className="sr-only">{t('common.loading')}</span>
    </div>
  );
}

/** Re-mounts the page wrapper on every route change so the enter animation replays. */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      <Suspense fallback={<Loading />}>
        <Routes location={location}>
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
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      {/* HashRouter: deep links work on GitHub Pages without server rewrites. */}
      <HashRouter>
        <ScrollToTop />
        <ScrollProgress />
        <Header />
        <main id="main" tabIndex={-1}>
          <AnimatedRoutes />
        </main>
        <Footer />
        <OfflineNote />
      </HashRouter>
    </I18nProvider>
  );
}
