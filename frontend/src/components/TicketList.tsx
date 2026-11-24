/** A table view of the same filtered tickets used by TicketBoard. */
import {Priority} from "./Priority";
import {deadline, statusClass} from "../tickets";
import type {Status, Ticket}
from "../tickets";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    visible: Ticket[];
    startTicket: (status?: Status, ticket?: Ticket) => void;
};

export function TicketList({visible, startTicket} : Props) {
    return (
        <div className="table-wrap">
            <table>
                <caption className="sr-only">Support tickets</caption>
                <thead>
                    <tr>
                        <th>Ticket</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Affected user</th>
                        <th>Assignee</th>
                        <th>Due</th>
                    </tr>
                </thead>
                <tbody>
                    {visible.map((t) => (
                        <tr key={t.id}>
                            <td>
                                <small>
                                    {t.id}
                                    · {t.category}
                                </small>
                                <button className="ticket-title" onClick={() => startTicket(t.status, t)}>
                                    {t.title}
                                </button>
                            </td>
                            <td>
                                <span className={"status-dot status-" + statusClass[t.status]}/> {t.status}
                            </td>
                            <td>
                                <Priority value={t.priority}/>
                            </td>
                            <td>{t.affectedUser || "Not specified"}</td>
                            <td>{t.assignee}</td>
                            <td>{deadline(t)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {!visible.length && (
                <p className="empty-column">No tickets match these filters.</p>
            )}
        </div>
    );
}
