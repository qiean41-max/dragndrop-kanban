// App.jsx

import {lazy, Suspense} from 'react';
import {Routes, Route, HashRouter as Router} from 'react-router-dom'
import { DarkModeProvider } from './components/Layout/DarkModeContext';
import { LanguageProvider } from './store/LanguageContext';
import Layout from './components/Layout/Layout';

// Pages
import Board from './pages/Kanbanboard/Board';
import CBanner from './components/Other/LegalInformation/CBanner';

// Legal & information
const InformationPage = lazy(() => import('./components/Other/InformationPage/InformationPage'));
const LegalNotice = lazy(() => import('./components/Other/LegalInformation/LegalNotice'));
const DataProtection = lazy(() => import('./components/Other/LegalInformation/DataProtection'));
const Disclaimer = lazy(() => import('./components/Other/LegalInformation/Disclaimer'));


function App() {

    return (
      <Router>
      <DarkModeProvider>
      <LanguageProvider>
      <Layout>
        <CBanner />
        <Suspense fallback={<p>Loading...</p>}>
          <Routes>
            <Route path="/" element={<Board />} />
            <Route path="/information" element={<InformationPage />} />
            <Route path="/legal-notice" element={<LegalNotice />} />
            <Route path="/data-protection" element={<DataProtection />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
          </Routes>
        </Suspense>
      </Layout>
      </LanguageProvider>
      </DarkModeProvider>
    </Router>
  );
}

export default App
