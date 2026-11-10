/**
 * START HERE: this file connects React to the HTML page.
 *
 * Startup order:
 *   index.html -> main.tsx -> App.tsx -> the visible ticket workspace
 *
 * main.tsx starts the app. App.tsx describes what the app displays.
 */

// StrictMode helps find problems during development.
// It can run rendering and effect checks extra times so bugs are easier to spot.
// It does not add a visible box or duplicate the page in production.
import { StrictMode } from "react";

// createRoot lets React manage the contents of an HTML element.
import { createRoot } from "react-dom/client";

// Load the shared styles: fonts, page background, and basic sizing rules.
import "./index.css";

// Import our main component. Its function is defined in App.tsx.
import App from "./App.tsx";

// document represents the web page loaded by the browser.
// Find the <div id="root"></div> that already exists in index.html.
const rootElement = document.getElementById("root");

// The element should exist. If someone removes it from index.html,
// stop here with a useful error rather than trying to use a missing element.
if (rootElement === null) {
  throw new Error(
    'Cannot start Waypoint: index.html needs a div with id="root".',
  );
}

// Give React control of that element. Keep the returned root in a variable.
const reactRoot = createRoot(rootElement);

// render asks React to display this component tree inside the root element.
// <App /> uses our App component. It is a self-closing JSX tag.
// JSX looks like HTML, but it can also use components that we wrote ourselves.
reactRoot.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
