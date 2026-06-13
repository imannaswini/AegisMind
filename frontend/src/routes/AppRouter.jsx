import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../components/layout/DashboardLayout";
import GlassPanel from "../components/ui/GlassPanel";
import { SkeletonBlock } from "../components/ui/Skeleton";

const LandingPage = lazy(() => import("../pages/LandingPage"));
const DashboardOverviewPage = lazy(() => import("../pages/DashboardOverviewPage"));
const SidebarPage = lazy(() => import("../pages/SidebarPage"));
const AgentsPage = lazy(() => import("../pages/AgentsPage"));
const ThreatsPage = lazy(() => import("../pages/ThreatsPage"));
const PoliciesPage = lazy(() => import("../pages/PoliciesPage"));
const ActivityPage = lazy(() => import("../pages/ActivityPage"));
const SettingsPage = lazy(() => import("../pages/SettingsPage"));

function RouteLoader() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1440px] items-center justify-center px-4 py-10 md:px-6">
      <GlassPanel className="w-full max-w-3xl space-y-4">
        <SkeletonBlock className="h-5 w-40" />
        <SkeletonBlock className="h-12 w-full max-w-xl" />
        <SkeletonBlock className="h-6 w-full max-w-2xl" />
        <div className="grid gap-4 md:grid-cols-2">
          <SkeletonBlock className="h-48 w-full" />
          <SkeletonBlock className="h-48 w-full" />
        </div>
      </GlassPanel>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardOverviewPage />} />
          <Route path="/sidebar" element={<SidebarPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/threats" element={<ThreatsPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
