import { groupTicketsByStatus, loadBoard } from "../src/domain/board";

export default function Page() {
  const { settings, data } = loadBoard();
  const columns = groupTicketsByStatus(data);
  return (
    <main>
      <h1>{settings.name}</h1>
      <section aria-labelledby="categories-heading">
        <h2 id="categories-heading">Categories</h2>
        <ul className="categories">
          {settings.categories.map((category) => <li key={category}>{category}</li>)}
        </ul>
      </section>
      <div className="board-columns">
        {columns.map(({ status, label, tickets }) => (
          <section className="board-column" key={status} aria-labelledby={`status-${status}`}>
            <h2 id={`status-${status}`}>{label}</h2>
            {tickets.length === 0 ? (
              <p>No tickets in this status.</p>
            ) : (
              <ul className="ticket-list">
                {tickets.map((ticket) => (
                  <li className="ticket-card" key={ticket.id}>
                    <h3>{ticket.subject}</h3>
                    <p>{ticket.id} · {data.companies.find((company) => company.id === ticket.company)?.name}</p>
                    <p>{ticket.category}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
