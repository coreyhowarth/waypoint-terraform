# Finding your way around the frontend

Start with `main.tsx`, then open `App.tsx`.

- `main.tsx` connects React to the HTML page.
- `App.tsx` remembers the tickets, selected filters, and open dialogs. It also handles saving and importing.
- `tickets.ts` describes a ticket's shape and supplies sample data and helper functions.
- `Icon.tsx` draws small reusable SVG icons.
- `App.css` and `index.css` still provide the shared styling.

## The component files

| File in components/   | What to study there |
| ---                   | --- |
| Sidebar.tsx           | Left navigation and profile |
| Topbar.tsx            | Breadcrumbs and notification button |
| PageHeader.tsx        | Page title, Import, and New ticket buttons |
| TicketSummary.tsx     | Three summary metrics |
| TicketToolbar.tsx     | Search, filters, and Board/List buttons |
| TicketBoard.tsx       | A loop that builds four status columns |
| TicketCard.tsx        | One ticket's title, details, and footer |
| TicketList.tsx        | The alternative table view |
| TicketForm.tsx        | The fields for creating or editing a ticket |
| Modal.tsx             | The reusable popup window around a form or message |
| ImportDialog.tsx      | File picker and import instructions |
| InfoDialog.tsx        | Help, settings, and future-section messages |
| Avatar.tsx            | A person's initials and badge color |
| Priority.tsx          | A priority label and its color |

## What props do

Look at this line in App.tsx:

```tsx
<TicketSummary open={open} dueToday={dueToday} healthy={healthy} />
```

The names on the left are the component's input names. The expressions inside
braces are the values App sends. TicketSummary receives those values and puts
them on screen. It does not keep a second ticket list.

Actions can also be passed as props:

```tsx
<TicketCard ticket={ticket} open={() => startTicket(ticket.status, ticket)} />
```

The card receives a ticket to display and a function to call when its title is
clicked. Calling that function asks App to open the editor.

## Follow a search from start to finish

1. App passes query and setQuery to TicketToolbar.
2. The user types into the toolbar's search input.
3. The input calls setQuery with the new text.
4. App remembers the text and calculates the matching tickets again.
5. App passes that matching list to TicketBoard or TicketList.
6. React updates the displayed results.

One shared list in App keeps the board, table, and metrics consistent.

## Suggested reading order

Start with Priority, then Avatar, TicketCard, and TicketBoard. These show how
small components fit together. Study TicketToolbar next for user interaction,
and TicketForm and App's saveTicket function when you are ready for forms.

JSX remains in the React components because it uses values and click handlers.
index.html remains the small outer page that starts the application.

This reorganization does not deploy the app or create backend resources. Demo
tickets are still saved in the browser under the same storage key.

frontend/src/
├── main.tsx                 Starts React
├── App.tsx                  Connects the page, data, and actions
├── tickets.ts               Ticket types, sample data, and helpers
├── Icon.tsx                 Reusable icons
│
├── components/
│   ├── Avatar.tsx           A person's initials badge
│   ├── Sidebar.tsx          Branding and navigation
│   ├── TicketSummary.tsx    Open tickets, due today, SLA health
│   ├── TicketToolbar.tsx    Search, filters, and view buttons
│   ├── TicketCard.tsx       One ticket
│   ├── TicketBoard.tsx      The four status columns
│   ├── TicketList.tsx       The table view
│   ├── TicketForm.tsx       Create and edit ticket fields
│   └── Modal.tsx            The reusable popup window
│
├── App.css                  Page and component styling
└── index.css                Shared styles for the whole app
