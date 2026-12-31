import { Navigate, Route, Routes } from "react-router-dom";
import { AppDataProvider } from "@/context/AppDataContext";
import { AuthGate } from "@/components/AuthGate";
import { Layout } from "@/components/Layout";
import { TodayPage } from "@/pages/TodayPage";
import { PipelinePage } from "@/pages/PipelinePage";
import { WorkshopPage } from "@/pages/WorkshopPage";
import { FinancePage } from "@/pages/FinancePage";
import { InventoryPage } from "@/pages/InventoryPage";
import { ContactsPage } from "@/pages/ContactsPage";
import { SettingsPage } from "@/pages/SettingsPage";

export default function App() {
  return (
    <AppDataProvider>
      <AuthGate>
        <Layout>
          <Routes>
            <Route path="/" element={<TodayPage />} />
            <Route path="/pipeline" element={<PipelinePage />} />
            <Route path="/workshop" element={<WorkshopPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </AuthGate>
    </AppDataProvider>
  );
}
