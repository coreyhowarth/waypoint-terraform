/** Displays one ticket. The open callback asks App to edit it. */
import {Icon} from "../Icon";
import {Avatar} from "./Avatar";
import {Priority} from "./Priority";
import {deadline} from "../tickets";
import type {Ticket}
from "../tickets";

// One card component can display any ticket. Its parent supplies the ticket and
// open action. Curly braces inside JSX insert JavaScript values, such as
// {ticket.title}.
export function TicketCard({ticket, open} : {
    ticket: Ticket;
    open: () => void;
}) {
    // open is a function supplied by App. () => void means it takes no arguments
    // and does not return a useful value. The button calls it when clicked.
    const dueLabel = deadline(ticket);
    let dueClasses = "ticket-due";
    if (dueLabel === "Overdue") {
        dueClasses += " overdue";
    }

    return (
        <article className="ticket-card">
            {/* Top row: ticket identity on the left, priority on the right. */}
            <div className="ticket-meta">
                <div className="ticket-identity">
                    <span className="ticket-id">{ticket.id}</span>
                    <span className="ticket-category">{ticket.category}</span>
                </div>
                <Priority value={ticket.priority}/>
            </div>
            {/* Pass the open function, without (), so it runs on click rather than now. */}
            <h3>
                <button className="ticket-title" onClick={open}>
                    {ticket.title}
                </button>
            </h3>
            <p>{ticket.description}</p>
            {/* || supplies a label when an older ticket has no affected user yet. */}
            <div className="ticket-affected-user">
                <span>Affected user:</span>
                {ticket.affectedUser || "Not specified"}
            </div>
            <footer className="ticket-footer">
                <span className="ticket-assignee">
                    <Avatar name={ticket.assignee} small/> {ticket.assignee}
                </span>
                <span className={dueClasses}>{dueLabel}</span>
                <span
                    className="comment-count"
                    aria-label={ticket.comments + " sample comments"}>
                    <Icon name="comment" size={15}/> {ticket.comments}
                </span>
            </footer>
        </article>
    );
}
