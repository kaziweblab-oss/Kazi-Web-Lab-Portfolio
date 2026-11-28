import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ErrorPage } from "../utils/error.page";
import { MainLayout } from "../views/layouts/public/main.layout";
import { AboutPage } from "../views/pages/public/about.page";
import { HomePage } from "../views/pages/public/home.page";
import { ProjectPage } from "../views/pages/public/projects.page";
import { ContactPage } from "../views/pages/public/contact.page";
import HireMe from "../views/pages/public/hire.page";
import {
  AdminEntryRoute,
  AdminLoginRoute,
  RequireAdmin,
} from "./adminRouteGuards.route";
import { AdminLayout } from "../views/layouts/admin/admin.layout";
import { AdminDashboard } from "../views/pages/admin/Dashboard";
import AboutUsManagement from "../views/pages/admin/AboutUsManagement.page";
import ProjectsManagementPage from "../views/pages/admin/ProjectsManagement.page";
import ContactManagementPage from "../views/pages/admin/ContactManagement.page";
import SettingPage from "../views/pages/admin/Setting.page";
import ProfilePage from "../views/pages/admin/Profile.page";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/*------------
           Public Routes
           -------------*/}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/hire-me" element={<HireMe />} />
        </Route>

        {/*----------
           Admin Routes
           ------------*/}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminEntryRoute />} />
          <Route path="/admin/login" element={<AdminLoginRoute />} />

          <Route element={<RequireAdmin />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route
              path="/admin/about-us-management"
              element={<AboutUsManagement />}
            />
            <Route
              path="/admin/projects-management"
              element={<ProjectsManagementPage />}
            />
            <Route
              path="/admin/contact-management"
              element={<ContactManagementPage />}
            />
            <Route path="/admin/setting" element={<SettingPage />} />
            <Route path="/admin/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};
