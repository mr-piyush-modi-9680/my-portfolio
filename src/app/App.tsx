import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/app/components/Layout";
import { AboutPage } from "@/app/pages/AboutPage";
import { SkillsPage } from "@/app/pages/SkillsPage";
import { ProjectsPage } from "@/app/pages/ProjectsPage";
import { AchievementsPage } from "@/app/pages/AchievementsPage";
import { AcademicsPage } from "@/app/pages/AcademicsPage";
import { CertificationsPage } from "@/app/pages/CertificationsPage";
import { ContactPage } from "@/app/pages/ContactPage";
import { Toaster } from "sonner";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster 
        position="top-right" 
        richColors 
        theme="dark"
        toastOptions={{
          style: {
            background: '#12121a',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            color: '#e8e8f0',
          },
        }}
      />
      <Layout>
        <Routes>
          <Route path="/" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}