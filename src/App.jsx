import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RouteLoader, ScrollToTop } from "./components";
import MainLayout from "./layouts/MainLayout";
import {
  HomePage,
  ExperiencePage,
  ProjectsPage,
  SkillsPage,
  ProjectDetailsPage,
  CertificationsPage,
  NotFoundPage,
} from "./pages";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteLoader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/experience"
          element={
            <MainLayout>
              <ExperiencePage />
            </MainLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <MainLayout>
              <ProjectsPage />
            </MainLayout>
          }
        />
        <Route
          path="/skills"
          element={
            <MainLayout>
              <SkillsPage />
            </MainLayout>
          }
        />
        <Route
          path="/project/:id"
          element={
            <MainLayout>
              <ProjectDetailsPage />
            </MainLayout>
          }
        />
        <Route
          path="/certifications"
          element={
            <MainLayout>
              <CertificationsPage />
            </MainLayout>
          }
        />
        <Route
          path="*"
          element={
            <MainLayout>
              <NotFoundPage />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
