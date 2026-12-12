import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PageShell } from './components/layout/PageShell';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { ConceptPage } from './pages/ConceptPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectPage } from './pages/ProjectPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlatformsPage } from './pages/PlatformsPage';
import { TeamPage } from './pages/TeamPage';
import './styles/global.css';
import './styles/rework.css';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/concept" element={<ConceptPage />} />
          <Route path="/platforms" element={<PlatformsPage />} />
          <Route path="/leistungen" element={<ServicesPage />} />
          <Route path="/projekt" element={<ProjectPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}

export default App;
