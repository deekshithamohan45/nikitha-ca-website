import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LazyMotion } from 'framer-motion';
// Fonts are served from this site (faster than loading them from Google).
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/playfair-display/latin-600.css';
import '@fontsource/playfair-display/latin-700.css';
import './index.css';
import Layout from './components/Layout';
import Home from './pages/Home';

// Other pages load only when visited, so the home page downloads less code.
const pages = () => import('./pages/Pages');
const more = () => import('./pages/More');
const About = lazy(() => pages().then((m) => ({ default: m.About })));
const Services = lazy(() => pages().then((m) => ({ default: m.Services })));
const ServiceDetail = lazy(() => pages().then((m) => ({ default: m.ServiceDetail })));
const Updates = lazy(() => pages().then((m) => ({ default: m.Updates })));
const Careers = lazy(() => pages().then((m) => ({ default: m.Careers })));
const Contact = lazy(() => pages().then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => pages().then((m) => ({ default: m.NotFound })));
const ArticlePage = lazy(() => more().then((m) => ({ default: m.ArticlePage })));
const AreaPage = lazy(() => more().then((m) => ({ default: m.AreaPage })));
const FaqPage = lazy(() => more().then((m) => ({ default: m.FaqPage })));

// Animation engine loads after the page first appears (smaller first download).
const motionFeatures = () => import('./lib/motion-features').then((mod) => mod.default);

const page = (el) => <Suspense fallback={<div className="page-loading" />}>{el}</Suspense>;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={motionFeatures} strict>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={page(<About />)} />
          <Route path="services" element={page(<Services />)} />
          <Route path="services/:id" element={page(<ServiceDetail />)} />
          <Route path="updates" element={page(<Updates />)} />
          <Route path="articles/:id" element={page(<ArticlePage />)} />
          <Route path="areas/:id" element={page(<AreaPage />)} />
          <Route path="faq" element={page(<FaqPage />)} />
          <Route path="careers" element={page(<Careers />)} />
          <Route path="contact" element={page(<Contact />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Route>
      </Routes>
    </BrowserRouter>
    </LazyMotion>
  </StrictMode>
);
