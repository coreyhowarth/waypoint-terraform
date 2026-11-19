/** The page title and actions to import or create a ticket. */
import {Icon} from "../Icon";
import type {Status, Ticket}
from "../tickets";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    setFormError: (message : string) => void;
    setImportOpen: (open : boolean) => void;
    startTicket: (status?: Status, ticket?: Ticket) => void;
};

export function PageHeader({setFormError, setImportOpen, startTicket} : Props) {
    return (
        <header className="page-header">
            <div>
                <h1>Tickets</h1>
                <p>Keep every request moving.</p>
            </div>
            <div className="header-actions">
                <button
                    className="button-secondary"
                    onClick={() => {
                    setFormError("");
                    setImportOpen(true);
                }}>
                    <Icon name="download"/>
                    Import
                </button>
                <button className="button-primary" onClick={() => startTicket()}>
                    <Icon name="plus"/>
                    New ticket
                </button>
            </div>
        </header>
    );
}
