import { useParams } from 'react-router-dom';

export function TicketDetailsPage() {
  const { ticketId } = useParams();

  return (
    <main>
      <h1>Detalhes do ticket</h1>
      <p>Identificador do ticket: {ticketId}</p>
    </main>
  );
}
