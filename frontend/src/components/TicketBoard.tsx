/** Groups the filtered tickets into status columns and displays a card for each one. */
import {Icon} from "../Icon";
import {TicketCard} from "./TicketCard";
import {statuses, statusClass} from "../tickets";
import type {Status, Ticket}
from "../tickets";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    visible: Ticket[];
    filtered: boolean;
    startTicket: (status?: Status, ticket?: Ticket) => void;
};

export function TicketBoard({visible, filtered, startTicket} : Props) {
    return (
        <section className="ticket-board" aria-label="Ticket board">
            {statuses.map((status) => {
                // This column only receives tickets whose status matches its heading. This
                // filter does not move or delete data; it chooses what this column displays.
                const columnTickets = visible.filter((t) => t.status === status);
                return (
                    <section
                        key={status}
                        className="ticket-column"
                        aria-labelledby={statusClass[status] + "-heading"}>
                        <header className="column-header">
                            <span className={"status-dot status-" + statusClass[status]}/>
                            <h2 id={statusClass[status] + "-heading"}>{status}</h2>
                            <span className="ticket-count">{columnTickets.length}</span>
                            <button
                                className="icon-button column-add"
                                aria-label={"Add ticket to " + status}
                                onClick={() => startTicket(status)}>
                                <Icon name="plus" size={18}/>
                            </button>
                        </header>
                        <div className="column-cards">
                            {columnTickets.map((ticket) => (<TicketCard
                                key={ticket.id}
                                ticket={ticket}
                                open={() => startTicket(ticket.status, ticket)}/>))}
                            {!columnTickets.length && (
                                <p className="empty-column">
                                    {filtered
                                        ? "No matching tickets"
                                        : "All clear here"}
                                </p>
                            )}
                        </div>
                        <button className="add-ticket" onClick={() => startTicket(status)}>
                            <Icon name="plus" size={18}/>
                            Add ticket
                        </button>
                    </section>
                );
            })}
        </section>
    );
}
