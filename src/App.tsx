import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminProtectedRoute } from './components/admin/AdminProtectedRoute';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/about/OurStoryPage';
import { OurFarmPage } from './pages/about/OurFarmPage';
import { SustainabilityPage } from './pages/about/SustainabilityPage';
import { CoffeeCatalogPage } from './pages/coffee/CoffeeCatalogPage';
import { CoffeeDetailPage } from './pages/coffee/CoffeeDetailPage';
import { CoffeeOriginsPage } from './pages/coffee/CoffeeOriginsPage';
import { QualityProcessingPage } from './pages/coffee/QualityProcessingPage';
import { ServicesPage } from './pages/services/ServicesPage';
import { BuyerCenterPage } from './pages/buyer/BuyerCenterPage';
import { GalleryPage } from './pages/resources/GalleryPage';
import { JournalPage } from './pages/resources/JournalPage';
import { JournalDetailPage } from './pages/resources/JournalDetailPage';
import { FaqPage } from './pages/resources/FaqPage';
import { ContactPage } from './pages/forms/ContactPage';
import { RequestSamplePage } from './pages/forms/RequestSamplePage';
import { RequestQuotePage } from './pages/forms/RequestQuotePage';
import { SearchPage } from './pages/utility/SearchPage';
import { PrivacyPolicyPage } from './pages/utility/PrivacyPolicyPage';
import { TermsConditionsPage } from './pages/utility/TermsConditionsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminAccountPage } from './pages/admin/AdminAccountPage';
import { AdminSecurityPage } from './pages/admin/AdminSecurityPage';
import { AdminModuleBoundaryPage } from './pages/admin/AdminModuleBoundaryPage';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Website (Phase 1 & Phase 2 preserved) */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />

              {/* About Us */}
              <Route path="/about/our-story" element={<OurStoryPage />} />
              <Route path="/about/our-farm" element={<OurFarmPage />} />
              <Route path="/about/sustainability" element={<SustainabilityPage />} />

              {/* Our Coffee */}
              <Route path="/coffee/catalog" element={<CoffeeCatalogPage />} />
              <Route path="/coffee/catalog/:slug" element={<CoffeeDetailPage />} />
              <Route path="/coffee/origins" element={<CoffeeOriginsPage />} />
              <Route path="/coffee/quality-processing" element={<QualityProcessingPage />} />

              {/* Export Services & Buyer Center */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/buyer-center" element={<BuyerCenterPage />} />

              {/* Resources */}
              <Route path="/resources/gallery" element={<GalleryPage />} />
              <Route path="/resources/journal" element={<JournalPage />} />
              <Route path="/resources/journal/:slug" element={<JournalDetailPage />} />
              <Route path="/resources/faq" element={<FaqPage />} />

              {/* Contact & Buyer Forms */}
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/request-sample" element={<RequestSamplePage />} />
              <Route path="/request-quote" element={<RequestQuotePage />} />

              {/* Utility & Legal Drafts */}
              <Route path="/search" element={<SearchPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-conditions" element={<TermsConditionsPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Admin Auth & Protected Foundation (Phase 3) */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route element={<AdminProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/account" element={<AdminAccountPage />} />
                <Route path="/admin/settings/security" element={<AdminSecurityPage />} />
                <Route path="/admin/modules/:group/:item" element={<AdminModuleBoundaryPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
