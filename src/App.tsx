import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { DashboardPage } from '@/pages/DashboardPage';
import { BacklogPage } from '@/pages/BacklogPage';
import { BoardPage } from '@/pages/BoardPage';
import { SprintPage } from '@/pages/SprintPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'backlog',   element: <BacklogPage /> },
      { path: 'board',     element: <BoardPage /> },
      { path: 'sprints',   element: <SprintPage /> },
      { path: 'reports',   element: <ReportsPage /> },
      { path: '*',         element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
