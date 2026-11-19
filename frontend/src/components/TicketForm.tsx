/** The create/edit fields. App handles submission and owns the saved ticket list. */
import { useState } from "react";
import type {FormEvent}
from "react";
import {categories, priorities, statuses, people} from "../tickets";
import type {Ticket, Status}
from "../tickets";
export type EditorState = {
    ticket?: Ticket;
    status: Status;
};

// datetime-local expects local wall time, while stored deadlines use ISO
// timestamps.
function localDateTime(iso : string) {
    const date = new Date(iso);
    // Dates are stored as one worldwide timestamp, but the form shows local time.
    const millisecondsPerMinute = 60000;
    const timeZoneDifference = date.getTimezoneOffset() * millisecondsPerMinute;
    const localClock = new Date(date.getTime() - timeZoneDifference);

    // The form expects text such as "2026-11-09T14:30". slice(0, 16) keeps just the
    // date, hour, and minute.
    return localClock
        .toISOString()
        .slice(0, 16);
}

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    editor: EditorState;
    saveTicket: (event : FormEvent < HTMLFormElement >) => void;
    formError: string;
    setEditor: (editor : EditorState | null) => void;
};

export function TicketForm({editor, saveTicket, formError, setEditor} : Props) {
    // Choose the starting date once when the form opens.
    // Editing keeps the ticket's date; a new ticket starts with tomorrow's date.
    const [initialDue] = useState(() =>
        editor.ticket?.due || new Date(Date.now() + 86400000).toISOString(),
    );
    return (
        <form className="ticket-form" onSubmit={saveTicket}>
            <label>
                Title
                <input
                    name="title"
                    required
                    maxLength={100}
                    defaultValue={editor.ticket
                    ?.title}
                    placeholder="What needs attention?"
                    autoFocus/>
            </label>
            <label>
                Description
                <textarea
                    name="description"
                    required
                    maxLength={2000}
                    rows={4}
                    defaultValue={editor.ticket
                    ?.description}
                    placeholder="Describe the issue and how we can help."/>
            </label>
            {/* This is the person with the issue, not the support technician.
          defaultValue fills the field; name lets App read it when saving. */}
            <label>
                Affected user
                <input
                    name="affectedUser"
                    maxLength={100}
                    defaultValue={editor.ticket
                    ?.affectedUser || ""}
                    placeholder="e.g. Alex Morgan"
                    aria-describedby="affected-user-help"/>
                <span id="affected-user-help" className="form-note">
                    Who is having the issue? The assignee is the technician helping them.
                </span>
            </label>
            <div className="form-grid">
                <label>
                    Category
                    <select
                        name="category"
                        defaultValue={editor.ticket
                        ?.category || "Access"}>
                        {categories.map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Priority
                    <select
                        name="priority"
                        defaultValue={editor.ticket
                        ?.priority || "Medium"}>
                        {priorities.map((p) => (
                            <option key={p}>{p}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Status
                    <select name="status" defaultValue={editor.status}>
                        {statuses.map((s) => (
                            <option key={s}>{s}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Assignee
                    <select
                        name="assignee"
                        defaultValue={editor.ticket
                        ?.assignee || "Unassigned"}>
                        {Array.from(new Set([
                            ...people,
                            editor.ticket
                                ?.assignee || "Unassigned"
                        ]),).map((p) => (
                            <option key={p}>{p}</option>
                        ))}
                    </select>
                </label>
            </div>
            {/* required lets the browser check that a value was entered before submitting. */}
            <label>
                Due date
                <input
                    name="due"
                    type="datetime-local"
                    required
                    defaultValue={localDateTime(initialDue)}/>
            </label>
            <p className="form-note">
                Demo workspace. Changes are saved only in this browser. {editor.ticket && " Comment counts are illustrative; conversations are not implemented yet."}
            </p>
            {formError && (
                <p className="form-error" role="alert">
                    {formError}
                </p>
            )}
            {/* Cancel closes the form. Submit saves the ticket. */}
            <div className="form-actions">
                <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setEditor(null)}>
                    Cancel
                </button>

                <button className="button-primary" type="submit">
                    {editor.ticket
                        ? "Save changes"
                        : "Create ticket"}
                </button>
            </div>
        </form>
    );
}