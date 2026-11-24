/** The left navigation and profile. Buttons report actions back to App. */
import {Icon} from "../Icon";
import {Avatar} from "./Avatar";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    clearFilters: () => void;
    setInfo: (title : string) => void;
};

export function Sidebar({clearFilters, setInfo} : Props) {
    return (
        <aside className="sidebar">
            <a className="brand" href="/" aria-label="Waypoint home">
                <span className="brand-mark"/>
                Waypoint<span className="brand-subtitle">SERVICE DESK</span>
            </a>
            {/* map turns each navigation entry into a button. key gives React a stable identity. */}
            <nav className="navigation" aria-label="Main navigation">
                {([
                    [
                        "Overview", "home"
                    ],
                    [
                        "Tickets", "ticket"
                    ],
                    [
                        "Assets", "box"
                    ],
                    [
                        "Knowledge base", "book"
                    ],
                    ["Reports", "chart"]
                ]as const)
                // Each entry is a two-item list. [label, icon] gives those items names.
                    .map(([label, icon]) => (
                    <button
                        key={label}
                        className={label === "Tickets"
                        ? "active"
                        : ""}
                        aria-current={label === "Tickets"
                        ? "page"
                        : undefined}
                        onClick={() => label === "Tickets"
                        ? clearFilters()
                        : setInfo(label)}>
                        <Icon name={icon}/> {label}
                    </button>
                ))}
            </nav>
            <div className="sidebar-footer">
                <div className="demo-label">
                    <span/>
                    DEMO WORKSPACE
                </div>
                <div className="user-profile">
                    <Avatar name="Corey Howarth"/>
                    <div>
                        <strong>Corey Howarth</strong>
                        <small>IT Support</small>
                    </div>
                </div>
                <button onClick={() => setInfo("Settings")}>
                    <Icon name="settings"/>
                    Settings
                </button>
            </div>
        </aside>
    );
}
