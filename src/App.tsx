import { SiteLayout } from './components/layout/SiteLayout';
import { DashboardPage } from './pages/DashboardPage';
import { HomePage } from './pages/HomePage';

export default function App() {
  if (window.location.pathname === '/dashboard') {
    return (
      <SiteLayout>
        <DashboardPage />
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  );
}
