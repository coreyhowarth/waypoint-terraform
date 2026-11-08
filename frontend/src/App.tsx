// Load the styles for our application layout.
import "./App.css";

// A React component is a function that returns UI markup.
// App is the main component for this screen.
function App() {
  return (
    // This wrapper will hold the sidebar and workspace side by side.
    <div className="app-layout">
      {/* JSX comments inside markup use this braces-and-stars syntax. */}

      {/* Sidebar: branding, navigation, and user information. */}
      <aside className="sidebar">
        {/* Clicking the brand navigates to the site's root address. */}
        <a className="brand" href="/">
          Waypoint
        </a>

        {/* aria-label names this navigation area for screen readers. */}
        <nav className="navigation" aria-label="Main navigation">
          {/* These buttons are placeholders until we add navigation. */}
          <button type="button">Overview</button>

          {/* "active" is a CSS class for highlighting the selected item.
              aria-current tells screen readers this is the current page. */}
          <button type="button" className="active" aria-current="page">
            Tickets
          </button>
          <button type="button">Assets</button>
          <button type="button">Knowledge base</button>
          <button type="button">Reports</button>
        </nav>

        {/* CSS will position this section at the bottom of the sidebar. */}
        <div className="sidebar-footer">
          <div className="user-profile">
            {/* Initials serve as a placeholder for a profile picture. */}
            <span className="avatar">CH</span>

            {/* This is display text, not a signed-in user account yet. */}
            <div>
              <strong>Corey Howarth</strong>
              <small>IT Support</small>
            </div>
          </div>

          <button type="button">Settings</button>
        </div>
      </aside>

      {/* Main content area: everything to the right of the sidebar. */}
      <main className="workspace">
        {/* Breadcrumbs show the user's location within the application. */}
        <div className="breadcrumb">
          Workspace <span>/</span> <strong>Tickets</strong>
        </div>

        {/* Header groups the page title and its primary actions. */}
        <header className="page-header">
          <div>
            <h1>Tickets</h1>
            <p>Keep every request moving.</p>
          </div>

          {/* These buttons will gain functionality in a later step.
              type="button" prevents accidental form submission if
              they are ever placed inside a form. */}
          <div className="header-actions">
            <button type="button" className="button-secondary">
              Import
            </button>
            <button type="button" className="button-primary">
              + New ticket
            </button>
          </div>
        </header>

        {/* Group the ticket summary metrics in a named section. */}
        <section className="ticket-summary" aria-label="Ticket summary">
          {/* One metric: its value and a label explaining what it counts.*/}
          <div className="summary-item">
            <strong className="summary-value">32</strong>
            <span className="summary-label">Open tickets</span>
          </div>

          {/* Sample count of tickets that need attention today. */}
          <div className="summary-item">
            <strong className="summary-value">8</strong>
            <span className="summary-label">Due today</span>
          </div>

          {/* Placeholder percentage of tickets meeting our service targets. */}
          <div className="summary-item">
            <strong className="summary-value">94%</strong>
            <span className="summary-label">SLA health</span>
          </div>
        </section>

        {/* Controls for choosing how tickets are displayed. */}
        <div className="ticket-toolbar">
          <div className="view-toggle" role="group" aria-label="Ticket view">
            {/* Board is selected for now; switching behavior comes later. */}
            <button type="button" className="selected" aria-pressed={true}>
              Board
            </button>

            <button type="button" aria-pressed={false}>
              List
            </button>
          </div>

          {/* A search field; filtering behavior will be added later. */}
          <input className="ticket-search" type="search" placeholder="Search tickets..." aria-label="Search tickets" />

          {/* Let users choose a priority; filtering behavior comes later. */}
          <select className="ticket-filter" aria-label="Filter by priority" defaultValue="all">
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Sample technicians; assignment filtering will be added later. */}
          <select className="ticket-filter" aria-label="Filter by assignee" defaultValue="all">
            <option value="all">All assignees</option>
            <option value="corey">Corey Howarth</option>
            <option value="lena">Lena Ortiz</option>
            <option value="evan">Evan Park</option>
            <option value="unassigned">Unassigned</option>
          </select>
        </div>

        {/* Group the columns that organize tickets by status. */}
        <section className="ticket-board" aria-label="Ticket board">
          {/* Each column represents one stage of the support workflow. */}
          <section className="ticket-column" aria-labelledby="new-heading">
            <header className="column-header">
              <h2 id="new-heading">New</h2>
              <span className="ticket-count">0</span>
            </header>
          </section>

          {/* Tickets currently being worked on belong in this column. */}
          <section className="ticket-column" aria-labelledby="progress-heading">
            <header className="column-header">
              <h2 id="progress-heading">In progress</h2>
              <span className="ticket-count">0</span>
            </header>
          </section>

          {/* Tickets awaiting a reply, approval, or vendor action go here. */}
          <section className="ticket-column" aria-labelledby="waiting-heading">
            <header className="column-header">
              <h2 id="waiting-heading">Waiting</h2>
              <span className="ticket-count">0</span>
            </header>
          </section>

          {/* Tickets whose issues have been resolved belong here. */}
          <section className="ticket-column" aria-labelledby="resolved-heading">
            <header className="column-header">
              <h2 id="resolved-heading">Resolved</h2>
              <span className="ticket-count">0</span>
            </header>
          </section>
          
        </section>
      </main>
    </div>
  );
}

// Allow other files to import App.
// The generated main.tsx uses it to render our screen.
export default App;
