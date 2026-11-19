/** Help, settings, and future-section messages share this information dialog. */
import {Modal} from "./Modal";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    info: string;
    setInfo: (title : string | null) => void;
    exportTickets: () => void;
};

export function InfoDialog({info, setInfo, exportTickets} : Props) {
    return (
        <Modal title={info} close={() => setInfo(null)}>
            {/* Read each condition as a question: is this Help? Notifications? Settings?
              The matching branch supplies the contents of this shared dialog. */}
            {info === "Help"
                ? (
                    <div className="dialog-copy">
                        <p>
                            Use search and filters to find a ticket. Switch between Board and List, or click
                            a ticket title to edit its details and status.
                        </p>
                        <p>
                            New ticket and column + buttons create tickets. Import accepts JSON exports from
                            this page.
                        </p>
                        <p>
                            This is a frontend demo with fictional data. SLA health means the percentage of
                            open tickets whose due date has not passed. Browser storage is local to this
                            browser and address.
                        </p>
                    </div>
                )
                : info === "Notifications"
                    ? (
                        <p className="dialog-copy">
                            You're all caught up. There are no new notifications in this demo workspace.
                        </p>
                    )
                    : info === "Settings"
                        ? (
                            <div className="dialog-copy">
                                <p>Light theme · Local demo workspace</p>
                                <p>
                                    Your ticket changes are saved in this browser. Export a copy to keep a portable
                                    backup.
                                </p>
                                <button className="button-secondary" onClick={exportTickets}>
                                    Export tickets
                                </button>
                            </div>
                        )
                        : (
                            <p className="dialog-copy">
                                {info}
                                is planned for a future lesson. This checkpoint focuses on the Tickets
                                workspace.
                            </p>
                        )
        }
        </Modal>
    );
}
