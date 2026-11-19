/** One priority badge. Colors come from the shared CSS. */
import type {Ticket}
from "../tickets";

// This component renders the same badge design for High, Medium, or Low.
// Ticket['priority'] restricts value to the priority choices defined in our
// Ticket type. The { value } syntax takes the value property out of the
// component's inputs. The type after ":" describes the permitted input; it does
// not change the value.
export function Priority({value} : {
    value: Ticket["priority"]
}) {
    // Convert "High" to "high" so it matches the CSS class .priority-high.
    const colorClass = "priority-" + value.toLowerCase();
    return <span className={"ticket-priority " + colorClass}>{value}</span>;
}
