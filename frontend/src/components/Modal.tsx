/** The shared popup shell. Its children supply the contents. */
import {useEffect, useRef} from "react";
import type {ReactNode}
from "react";
import {Icon} from "../Icon";

// A modal is a window displayed above the page, such as the ticket editor. The
// browser keeps keyboard focus inside it and supports Escape to close it.
// ReactNode means anything React can display: text, elements, or other
// components.
export function Modal({title, close, children} : {
    title: string;
    close: () => void;
    children: ReactNode;
}) {
    // ref.current will point to the actual <dialog> after React puts it on the
    // page.
    const ref = useRef < HTMLDialogElement > (null);
    // Open the browser dialog after it exists. [] means this effect has no changing
    // inputs.
    useEffect(() => {
        const dialogElement = ref.current;

        // Check that React has connected the ref to the HTML dialog.
        if (dialogElement) {
            dialogElement.showModal(); // Ask the browser to open it above the page.
        }
    }, []);

    // Effects run after React updates the page, not while JSX is being calculated.
    // StrictMode may run an extra setup check during development.
    return (
        <dialog
            ref={ref}
            className="modal"
            onCancel={close}
            onClick={(event) => {
                // Close only when the empty dialog surface itself was clicked.
                if (event.target === event.currentTarget) {
                    close();
                }
            }}
            aria-labelledby="modal-title">
            <div className="modal-heading">
                <h2 id="modal-title">{title}</h2>
                <button className="icon-button" onClick={close} aria-label="Close dialog">
                    <Icon name="close"/>
                </button>
            </div>
            {/* children means whatever JSX the parent places between <Modal> and </Modal>. */}
            {children}
        </dialog>
    );
}
