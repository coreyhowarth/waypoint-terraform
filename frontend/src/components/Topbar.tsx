/** Breadcrumbs, notifications, and the current profile. */
import {Icon} from "../Icon";
import {Avatar} from "./Avatar";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    setInfo: (title : string) => void;
};

export function Topbar({setInfo} : Props) {
    return (
        <div className="topbar">
            <div className="breadcrumb">
                Workspace<span>/</span>
                <strong>Tickets</strong>
            </div>
            <div className="topbar-right">
                <span className="workspace-label">Waypoint ServiceDesk</span>
                <button
                    className="icon-button notification-button"
                    aria-label="View notifications"
                    onClick={() => setInfo("Notifications")}>
                    <Icon name="bell"/>
                    <i/>
                </button>
                <Avatar name="Corey Howarth"/>
            </div>
        </div>
    );
}
