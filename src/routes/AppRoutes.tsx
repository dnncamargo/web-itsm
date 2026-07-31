import { Route, Routes } from 'react-router-dom';
import { HomePage } from '../pages/public/HomePage';
import { NewTicketPage } from '../pages/public/NewTicketPage';
import { NotFoundPage } from '../pages/public/NotFoundPage';
import { TicketTrackingPage } from '../pages/public/TicketTrackingPage';
import { LoginPage } from '../pages/technician/LoginPage';
import { TicketDetailsPage } from '../pages/technician/TicketDetailsPage';
import { TicketQueuePage } from '../pages/technician/TicketQueuePage';
import { ProtectedRoute } from './ProtectedRoute';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/ordens/nova" element={<NewTicketPage />} />
      <Route path="/ordens/acompanhar" element={<TicketTrackingPage />} />

      <Route path="/tecnico/login" element={<LoginPage />} />

      <Route
        path="/tecnico/tickets"
        element={
          <ProtectedRoute>
            <TicketQueuePage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/tecnico/tickets/:ticketId"
        element={
          <ProtectedRoute>
            <TicketDetailsPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
