/** Displays the totals calculated by App; no separate copy of the ticket data. */
import {Icon} from "../Icon";
import type {Ticket}
from "../tickets";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    open: Ticket[];
    dueToday: number;
    healthy: number | null;
};

export function TicketSummary({open, dueToday, healthy} : Props) {
    return (
        <section className="ticket-summary" aria-label="Ticket summary">
            <div className="summary-item">
                <Icon name="ticket" size={30}/>
                <strong className="summary-value">{open.length}</strong>
                <span className="summary-label">Open tickets</span>
            </div>
            <div className="summary-item">
                <Icon name="calendar" size={30}/>
                <strong className="summary-value">{dueToday}</strong>
                <span className="summary-label">Due today</span>
            </div>
            <div
                className="summary-item"
                title="Demo measure: percentage of open tickets that are not overdue.">
                <Icon name="trend" size={30}/>
                <strong className="summary-value">
                    {healthy === null
                        ? "—"
                        : healthy + "%"}
                </strong>
                <span className="summary-label">
                    SLA health<small>Open tickets on time</small>
                </span>
            </div>
        </section>
    );
}
