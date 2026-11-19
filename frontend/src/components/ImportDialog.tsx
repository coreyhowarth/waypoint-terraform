/** JSON import instructions, file picker, and export button. App validates the data. */
import {Modal} from "./Modal";
import {Icon} from "../Icon";

// Props are values or actions supplied by App. This component does not own the
// ticket list.
type Props = {
    setImportOpen: (open : boolean) => void;
    exportTickets: () => void;
    importTickets: (file?: File) => Promise < void >;
    formError: string;
};

export function ImportDialog({setImportOpen, exportTickets, importTickets, formError} : Props) {
    return (
        <Modal title="Import tickets" close={() => setImportOpen(false)}>
            <p className="dialog-copy">
                Import a Waypoint JSON export. New ticket IDs are added; existing IDs are
                skipped.
            </p>
            <button className="button-secondary" onClick={exportTickets}>
                <Icon name="download"/>
                Export current tickets as a template
            </button>
            <label className="upload-field">
                Choose a JSON file
                <input
                    type="file"
                    accept=".json,application/json"
                    onChange={(e) => void importTickets(e.target.files
                    ?.[0])}/>
            </label>
            {formError && (
                <p className="form-error" role="alert">
                    {formError}
                </p>
            )}
        </Modal>
    );
}
