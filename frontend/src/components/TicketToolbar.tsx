/** Search and filter controls. Each setter tells App that the user changed a choice. */
import {Icon} from "../Icon";
import {Avatar} from "./Avatar";
import {people, priorities} from "../tickets";
import type {Ticket}
from "../tickets";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    view: "board" | "list";
    setView: (view : "board" | "list") => void;
    query: string;
    setQuery: (query : string) => void;
    priority: string;
    setPriority: (priority : string) => void;
    assignee: string;
    setAssignee: (assignee : string) => void;
    tickets: Ticket[];
};

export function TicketToolbar({
    view,
    setView,
    query,
    setQuery,
    priority,
    setPriority,
    assignee,
    setAssignee,
    tickets
} : Props) {
    return (
        <div className="ticket-toolbar">
            <div className="view-toggle" role="group" aria-label="Ticket view">
                <button
                    className={view === "board"
                    ? "selected"
                    : ""}
                    aria-pressed={view === "board"}
                    onClick={() => setView("board")}>
                    <Icon name="board"/>
                    Board
                </button>
                <button
                    className={view === "list"
                    ? "selected"
                    : ""}
                    aria-pressed={view === "list"}
                    onClick={() => setView("list")}>
                    <Icon name="list"/>
                    List
                </button>
            </div>
            {/* event.target is the input that changed. Its value is the current typed text.
              setQuery stores that text, so React recalculates the matching tickets. */}
            <div className="search-field">
                <Icon name="search"/>
                <input
                    className="ticket-search"
                    type="search"
                    placeholder="Search tickets..."
                    aria-label="Search tickets"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}/>
            </div>
            <select
                className="ticket-filter"
                aria-label="Filter by priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}>
                <option value="all">All priorities</option>
                {priorities.map((p) => (
                    <option key={p}>{p}</option>
                ))}
            </select>
            <select
                className="ticket-filter"
                aria-label="Filter by assignee"
                value={assignee}
                onChange={(event) => setAssignee(event.target.value)}>
                <option value="all">All assignees</option>
                {Array.from(new Set([
                    ...people,
                    ...tickets.map((t) => t.assignee)
                ]),).map((p) => (
                    <option key={p}>{p}</option>
                ))}
            </select>
            {/* slice(0, 3) selects the first three people without changing the original list. */}
            <div className="team-avatars" aria-label="Six demo technicians">
                {people
                    .slice(0, 3)
                    .map((p) => (<Avatar key={p} name={p}/>))}
                <span className="team-more">+3</span>
            </div>
        </div>
    );
}
