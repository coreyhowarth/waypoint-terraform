/**
 * APP: THE PAGE COORDINATOR
 *
 * main.tsx starts React and displays this component.
 * App remembers shared tickets and filters, handles saving/importing, and
 * passes values and actions to the smaller components in components/.
 *
 * Read the state first, then calculations, actions, and finally the JSX.
 * To study the appearance of one area, open its matching component file.
 * Read COMPONENTS.md for a map and a beginner-friendly example of props.
 */

import {useEffect, useState} from "react";
import type {FormEvent}
from "react";
import {Icon} from "./Icon";
import {isTicket, loadTickets, storageKey} from "./tickets";
import type {Status, Ticket}
from "./tickets";
import type {EditorState}
from "./components/TicketForm";
import {Sidebar} from "./components/Sidebar";
import {Topbar} from "./components/Topbar";
import {PageHeader} from "./components/PageHeader";
import {TicketSummary} from "./components/TicketSummary";
import {TicketToolbar} from "./components/TicketToolbar";
import {TicketBoard} from "./components/TicketBoard";
import {TicketList} from "./components/TicketList";
import {TicketForm} from "./components/TicketForm";
import {ImportDialog} from "./components/ImportDialog";
import {InfoDialog} from "./components/InfoDialog";
import {Modal} from "./components/Modal";
import "./App.css";

function App() {
    // APP MEMORY: each useState returns [current value, function to update that
    // value]. Calling a setter asks React to run this component again and update
    // the changed UI. State makes the UI respond immediately when tickets or
    // filters change. Ticket[] means an array of tickets. Passing loadTickets
    // (without parentheses) lets React load saved data when this component
    // initializes, not on every render.
    const [tickets,
        setTickets] = useState < Ticket[] > (loadTickets);
    // These values remember the selected view, search text, and dropdown choices.
    // "board" | "list" means only these two text values are permitted.
    const [view,
        setView] = useState < "board" | "list" > ("board");
    // An empty string means the user has not entered a search.
    const [query,
        setQuery] = useState("");
    // "all" tells the filter to accept every priority.
    const [priority,
        setPriority] = useState("all");
    // This separate value remembers the person selected in the assignee dropdown.
    const [assignee,
        setAssignee] = useState("all");
    // null means the editor is closed. An object tells it which status/ticket to
    // show. ticket? means an existing ticket is optional: without one, we are
    // creating a ticket.
    const [editor,
        setEditor] = useState < EditorState | null > (null);
    // The remaining state controls dialogs and messages shown to the user. A dialog
    // title opens an information window; null keeps that window closed.
    const [info,
        setInfo] = useState < string | null > (null);
    // false/true are booleans: simple no/yes values.
    const [importOpen,
        setImportOpen] = useState(false);
    // Empty message strings hide their notices. Nonempty strings show the text.
    const [message,
        setMessage] = useState("");
    // Storage errors describe a failure to save in this browser.
    const [storageError,
        setStorageError] = useState("");
    // Form errors explain why an entry or imported file could not be accepted.
    const [formError,
        setFormError] = useState("");

    // Keep a clock in state so time-based totals update every minute.
    // The timer runs after rendering; cleanup stops it when the app closes.
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        const timer = window.setInterval(() => setNow(Date.now()), 60000);
        return () => window.clearInterval(timer);
    }, []);

    // Save from the create/edit/import actions, rather than from a render effect.
    // If storage fails, keep the changes on screen and explain they are temporary.
    function storeTickets(nextTickets: Ticket[]) {
        setTickets(nextTickets);
        try {
            localStorage.setItem(storageKey, JSON.stringify(nextTickets));
            setStorageError("");
        } catch {
            setStorageError("Browser storage is unavailable. Changes will last only for this session.");
        }
    }

    // DERIVED VALUES: calculate these from state instead of storing duplicate
    // counts. filter keeps matching tickets; it does not delete tickets from the
    // original array. && means all conditions must pass; || means either condition
    // can pass. Search ignores letter case and extra spaces around the entered
    // text.
    const searchText = query
        .trim()
        .toLowerCase();

    const visible = tickets.filter((ticket) => {
        // This function runs once for each ticket.
        const matchesPriority = priority === "all" || ticket.priority === priority;
        const matchesAssignee = assignee === "all" || ticket.assignee === assignee;

        // Combine the searchable fields into one piece of text.
        const searchableText = [
            ticket.id,
                ticket.title,
                ticket.description,
                ticket.category,
                ticket.assignee,
                ticket.affectedUser, // Search also finds the person who needs help.
            ]
            .join(" ")
            .toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        // Returning true keeps this ticket in visible. Returning false leaves it out.
        return matchesPriority && matchesAssignee && matchesSearch;
    });

    // Dashboard totals describe the whole workspace, even when the board is
    // filtered.
    const open = tickets.filter((t) => t.status !== "Resolved");
    const today = new Date(now).toDateString();
    const ticketsDueToday = open.filter((ticket) => {
        const dueDay = new Date(ticket.due).toDateString();
        return dueDay === today;
    });
    const dueToday = ticketsDueToday.length; // .length is the number of items in a list.
    // This demo's SLA percentage counts open tickets that have not passed their
    // deadline. condition ? first : second chooses a value; null avoids dividing by
    // zero.
    let healthy : number | null = null; // let allows us to assign a different value below.
    if (open.length > 0) {
        const onTimeTickets = open.filter((ticket) => Date.parse(ticket.due) >= now,);
        const onTimeFraction = onTimeTickets.length / open.length;
        healthy = Math.round(onTimeFraction * 100); // Round to a whole percentage.
    }
    const filtered = query !== "" || priority !== "all" || assignee !== "all";
    // Event handlers are functions we call in response to clicks or form
    // submissions.
    function clearFilters() {
        setQuery("");
        setPriority("all");
        setAssignee("all");
    }

    function startTicket(status : Status = "New", ticket?: Ticket) {
        setFormError(""); // Clear any error left from a previous form.
        setEditor({status, ticket}); // Remember what to edit; the JSX opens the dialog.
    }

    // SAVE: read form values, validate them, then update React's ticket state.
    function saveTicket(event : FormEvent < HTMLFormElement >) {
        // Stop the browser's usual form submission, which would reload the page.
        event.preventDefault();
        // currentTarget is the form. Input name attributes become the keys in FormData.
        const data = new FormData(event.currentTarget);
        // get('title') reads the input with name="title". || '' supplies empty text if
        // nothing was found; trim removes edge spaces.
        const title = String(data.get("title") || "").trim();
        const description = String(data.get("description") || "").trim();
        // Read the person's name. Blank is allowed when we do not know it yet.
        const affectedUser = String(data.get("affectedUser") || "").trim();
        if (affectedUser.length > 100) {
            setFormError("Please keep the affected user's name to 100 characters or fewer.");
            return;
        }
        // ! means "not". Empty text fails this check; return stops this function early.
        if (!title || !description) {
            setFormError("Please enter a title and description, not just spaces.");
            return;
        }
        const due = new Date(String(data.get("due")));
        // An invalid date does not have a usable numeric timestamp.
        if (!Number.isFinite(due.getTime())) {
            setFormError("Please select a valid due date.");
            return;
        }
        // Find the largest numeric ticket ID and add one for a new local demo ticket.
        const existingNumbers = tickets.map((existingTicket) => {
            const numberPart = existingTicket
                .id
                .replace("IT-", "");
            return Number(numberPart) || 0;
        });
        // ... spreads a list into separate arguments for Math.max.
        const nextId = Math.max(2057, ...existingNumbers) + 1;
        // Construct one object containing the form's values. "as" tells TypeScript the
        // expected type; it does not validate runtime data. These choices come from
        // our fixed dropdown options.
        const ticket : Ticket = {
            id: editor
                ?.ticket
                    ?.id || "IT-" + nextId,
            // Writing title is shorthand for title: title (property name and variable
            // match).
            title,
            description,
            affectedUser,
            category: data.get("category")as Ticket["category"],
            priority: data.get("priority")as Ticket["priority"],
            status: data.get("status")as Status,
            assignee: String(data.get("assignee")),
            due: due.toISOString(),
            comments: editor
                ?.ticket
                    ?.comments || 0
        };
        // For an edit, replace only the matching ticket. For a new ticket, append it.
        // map and ... create a new array without changing the original one.
        const nextTickets = editor?.ticket
            ? tickets.map((existing) => existing.id === ticket.id ? ticket : existing)
            : [...tickets, ticket];
        storeTickets(nextTickets);
        clearFilters();
        setMessage(ticket.id + (editor
            ?.ticket
                ? " updated."
                : " created."));
        // Closing the editor removes its Modal from the rendered page.
        setEditor(null);
    }
    // Browser API work: create a downloadable JSON file, then release its temporary
    // URL.
    function exportTickets() {
        // JSON is a text format for storing objects. The 2 adds readable indentation.
        const fileContents = JSON.stringify(tickets, null, 2);
        const file = new Blob([fileContents], {type: "application/json"});
        const url = URL.createObjectURL(file); // A temporary browser address for this file.

        const link = document.createElement("a");
        link.href = url;
        link.download = "waypoint-tickets.json";
        link.click(); // Start a download as though the user clicked a link.

        // After one second, release the temporary address to avoid keeping it in memory.
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    // async/await lets us wait for a file to be read without blocking the page.
    // Imported JSON starts as unknown; isTicket checks its contents before we use
    // it.
    async function importTickets(file?: File) {
        // The user might close the file picker without choosing anything.
        if (!file)
            return;
        try {
            if (file.size > 1000000)
                throw new Error("Choose a JSON file smaller than 1 MB.");

            // await pauses this function until the file text is ready; the page stays
            // usable.
            const fileContents = await file.text();
            const incoming : unknown = JSON.parse(fileContents);

            // unknown means "we do not know its shape yet". every(isTicket) checks every
            // entry using the validator from tickets.ts.
            if (!Array.isArray(incoming) || !incoming.length || !incoming.every(isTicket))
                throw new Error("Use a Waypoint JSON export containing valid ticket records.",);
            if (new Set(incoming.map((t) => t.id)).size !== incoming.length)
                throw new Error("The file contains duplicate ticket IDs.");

            // A Set is a collection of unique values, useful for spotting existing IDs.
            const existing = new Set(tickets.map((t) => t.id));
            const additions = incoming.filter((t) => !existing.has(t.id));
            // Add only the new records, preserving tickets already in the workspace. Both
            // spreads unpack arrays into one new combined array.
            storeTickets([...tickets, ...additions]);
            clearFilters();
            setMessage(additions.length + " tickets imported. Existing IDs were skipped.",);
            setImportOpen(false);
        } catch (error) {
            // instanceof checks whether this is an Error object with a readable message.
            setFormError(error instanceof Error
                ? error.message
                : "Could not read this file.",);
        }
    }

    // RENDER: JSX describes what the screen should look like for the current state.
    // React compares this result with the previous render and updates the browser.
    return (
        <div className="app-layout">
            <Sidebar clearFilters={clearFilters} setInfo={setInfo}/>

            <main className="workspace">
                {/* This header is ordinary markup. The click handler opens an information dialog. */}
                <Topbar setInfo={setInfo}/> {/* This page heading has actions that change state to open the corresponding form. */}
                <PageHeader
                    setFormError={setFormError}
                    setImportOpen={setImportOpen}
                    startTicket={startTicket}/> {/* Summary values are derived from the same data that renders the cards. */}
                <TicketSummary open={open} dueToday={dueToday} healthy={healthy}/> {/* CONTROLLED INPUTS: value reads state; onChange updates state as the user types.
          onClick={() => ...} supplies a function to run later, when the button is clicked. */}
                <TicketToolbar
                    view={view}
                    setView={setView}
                    query={query}
                    setQuery={setQuery}
                    priority={priority}
                    setPriority={setPriority}
                    assignee={assignee}
                    setAssignee={setAssignee}
                    tickets={tickets}/> {/* condition && JSX displays content only when the condition is truthy. */}
                {storageError && (
                    <p className="notice" role="alert">
                        {storageError}
                    </p>
                )}
                {message && (
                    <div className="notice" role="status">
                        {message}
                        <button
                            className="icon-button"
                            aria-label="Dismiss message"
                            onClick={() => setMessage("")}>
                            <Icon name="close" size={16}/>
                        </button>
                    </div>
                )}
                {filtered && (
                    <div className="filter-result">
                        {visible.length}{" "}
                        matching tickets
                        <button onClick={clearFilters}>Clear filters</button>
                    </div>
                )}

                {/* Choose Board or List from view state. Both use the same filtered tickets.
          map builds one column per status and one TicketCard per matching ticket.
          key={ticket.id} lets React track the same ticket when the list changes. */}
                {/* Show the board when "board" is selected; otherwise show the list. */}
                {view === "board"
                    ? (<TicketBoard visible={visible} filtered={filtered} startTicket={startTicket}/>)
                    : (<TicketList visible={visible} startTicket={startTicket}/>)}
                <div className="workspace-footer">
                    <span>Fictional tickets · Saved in this browser</span>
                    <button onClick={() => setInfo("Help")}>
                        <Icon name="help" size={17}/>
                        Help
                    </button>
                </div>
            </main>

            {/* CONDITIONAL DIALOG: editor being non-null makes the ticket form appear.
        defaultValue fills fields when the form opens; the browser holds edits until Save.
        Unlike the search field, these inputs do not need state updates on every keystroke. */}
            {editor && (
                <Modal
                    title={editor.ticket
                    ? editor.ticket.id + " · Ticket details"
                    : "Create a ticket"}
                    close={() => setEditor(null)}>
                    {/* onSubmit calls saveTicket when the user submits with the button or Enter. */}
                    <TicketForm
                        editor={editor}
                        saveTicket={saveTicket}
                        formError={formError}
                        setEditor={setEditor}/>
                </Modal>
            )}
            {/* The file picker reads a local file into this demo; it does not upload it to AWS. */}
            {importOpen && (<ImportDialog
                setImportOpen={setImportOpen}
                exportTickets={exportTickets}
                importTickets={importTickets}
                formError={formError}/>)}
            {/* Reuse the same Modal shell for help, settings, and future-section explanations. */}
            {info && (<InfoDialog info={info} setInfo={setInfo} exportTickets={exportTickets}/>)}
        </div>
    );
}
// main.tsx imports App and mounts it inside index.html's <div id="root">.
export default App;
