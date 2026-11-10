Waypoint ServiceDesk is a working frontend for a mock IT ticketing system. It lets you browse, search, create, and edit
tickets. Terraform manages the AWS infrastructure that will host it.

There are two parts to the project: the application people use and the infrastructure that delivers it.

1. The application The React app currently supports:

-   A ticket board with New → In progress → Waiting → Resolved columns.
-   A List view of the same tickets.
-   Search and priority/assignee filters.
-   Creating tickets and editing their details or status.
-   Summary metrics calculated from the ticket data.
-   Importing and exporting tickets as JSON files. Tickets are currently saved in your browser’s local storage. They
    survive a refresh, but another browser or computer has its own separate copy. User accounts, a shared database, and
    a backend API are still future work.

2. How the app starts index.html ↓ loads main.tsx ↓ displays App.tsx ↓ assembles Smaller components ↓ The page you see
   File What it does index.html Provides the outer HTML page and an empty <div id="root">. main.tsx Gives React control
   of that root element and asks it to display App. App.tsx Remembers shared data, handles actions, and decides what
   components to display. App.css Styles the page layout, cards, controls, and dialogs. index.css Sets shared defaults
   such as fonts, background, and focus outlines.

React components are functions that describe pieces of the screen. React calls them and uses the returned JSX—the
HTML-like markup—to update the browser.

3. How the components fit together App.tsx is the coordinator. The smaller components each handle a particular part of
   the interface. App ├── Sidebar ├── Topbar ├── PageHeader ├── TicketSummary ├── TicketToolbar ├── TicketBoard OR
   TicketList │ └── TicketCard │ ├── Avatar │ └── Priority └── Dialogs ├── Modal + TicketForm ├── ImportDialog └──
   InfoDialog Component Its responsibility Sidebar Branding, navigation, and profile display Topbar Breadcrumbs and
   notification button PageHeader Tickets heading, Import, and New ticket buttons TicketSummary Open tickets, due today,
   and demo SLA health TicketToolbar Search, filters, and Board/List selection TicketBoard Groups matching tickets into
   four columns TicketCard Displays one ticket TicketList Displays matching tickets in a table TicketForm Collects
   values for a new or existing ticket Modal Provides the reusable popup window ImportDialog Provides the file picker
   and import instructions InfoDialog Shows help, settings, and future-section messages Avatar / Priority Display
   reusable initials and priority badges

The sidebar’s other sections—such as Assets and Reports—currently explain that they’re planned for future lessons.

4. Where the data lives [tickets.ts](C:/Users/Corey
   Howarth/Documents/Development/waypoint-terraform/frontend/src/tickets.ts) defines what a ticket looks like and
   provides the fictional starting data.

Each ticket has information such as: ID IT-2048 Title VPN access request Description Need remote VPN access... Category
Network Priority High Status New Assignee Corey Howarth Due date A date and time Comments An illustrative count While
the app runs, App.tsx holds the shared ticket list in React state.

State is information React remembers. When we update it, React recalculates what should appear on the screen.

The smaller components receive data through props. For example: <TicketCard ticket={ticket} open={openTicket} /> This
means:

-   Give the card this ticket to display.
-   Give it a function to call when the user wants to open the ticket. The card doesn’t maintain a separate ticket
    database. It uses the information supplied by its parent.

5. What happens when you use the page When you search:
1. You type into the search field in TicketToolbar.
1. Its change handler updates the search text remembered by App.
1. App filters the ticket list.
1. The matching tickets are passed to TicketBoard or TicketList.
1. React updates the displayed results. Filtering doesn’t delete tickets. It only changes which ones are shown.

When you save a ticket:

1. You open the create/edit dialog.
2. TicketForm displays the input fields.
3. Submitting the form calls saveTicket in App.
4. That function reads and checks your entries.
5. It adds a ticket or replaces the edited ticket in state.
6. React updates the cards, columns, and totals.
7. A useEffect saves the updated list to browser storage. The same data supplies both views and the summary, which keeps
   them consistent. Comment counts are still sample values; there isn’t a working conversation system yet.

8. How development and AWS hosting work Tool or service Purpose TypeScript Adds checks that help catch coding mistakes
   React Builds and updates the interactive interface Vite Runs the local development server and creates the production
   build npm Installs dependencies and runs scripts such as npm run dev Git Records checkpoints of the source code
   GitHub Stores the checkpoints you push online Terraform Defines and manages AWS infrastructure

During development: Edit source files → Vite → Local browser preview For the public website: React source → Production
build → S3 → CloudFront → Visitor Your Terraform configuration manages:

-   S3 bucket: stores the website’s built files.
-   Public-access block: keeps the bucket private.
-   CloudFront: provides the public HTTPS website address.
-   Origin Access Control: signs CloudFront’s requests to S3.
-   Bucket policy: authorizes your CloudFront distribution to read the files. Your completed React page is still local.
    The last confirmed public deployment was the original test page. Uploading code to GitHub and publishing the website
    to S3 are separate actions.

7. Where we are now You have a complete frontend demo, organized into smaller, commented files, plus deployed AWS
   frontend hosting.

The remaining major stages are:

1. Save the latest frontend checkpoint to GitHub.
2. Build and publish the React page to S3/CloudFront.
3. Design the backend API, database, and access controls.
4. Connect the React app to shared ticket storage in AWS. For a guided tour of the code, use
   [COMPONENTS.md](C:/Users/Corey Howarth/Documents/Development/waypoint-terraform/frontend/src/COMPONENTS.md). A good
   reading order is main.tsx → App.tsx → TicketCard.tsx → TicketBoard.tsx.
