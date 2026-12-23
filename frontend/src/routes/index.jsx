import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import IdeasPage from "../features/ideas/pages/IdeasPage";
import MeetingsPage from "../features/meetings/pages/MeetingsPage";
import ProjectsPage from "../features/projects/pages/ProjectsPage";
import DiscussionsPage from "../features/discussions/pages/DiscussionsPage";
import TeamManagementPage from "../features/team-management/pages/TeamManagementPage";
import TeamDirectoryPage from "../features/team-directory/pages/TeamDirectoryPage";
import ModulePage from "../components/common/ModulePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "ideas", element: <IdeasPage /> },
      { path: "meetings", element: <MeetingsPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "discussions", element: <DiscussionsPage /> },
      { path: "team-management", element: <TeamManagementPage /> },
      {
        path: "team-directory",
        element: <TeamDirectoryPage />
      }
    ]
  }
]);

export default router;
