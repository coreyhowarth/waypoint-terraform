/** A reusable initials badge. The parent supplies the person and size. */
import {people} from "../tickets";

// A small reusable avatar keeps fictional people identifiable without external
// images. Props are inputs supplied by the parent: for example, <Avatar
// name="Lena Ortiz" />. small = false supplies a default when the parent does
// not pass a size.
export function Avatar({
    name,
    small = false
} : {
    name: string;
    small?: boolean;
}) {
    // Split the name into words, take the first letters, and join them (Lena Ortiz
    // -> LO).
    const words = name.split(" "); // "Lena Ortiz" becomes ["Lena", "Ortiz"].
    const firstLetters = words.map((word) => word[0]); // Read the first letter of each word.
    const initials = firstLetters
        .slice(0, 2)
        .join(""); // Keep two letters: "LO".

    // indexOf finds this person's position in our sample team. It returns -1 for an
    // unknown person, so Math.max keeps the result at least zero.
    const personPosition = Math.max(0, people.indexOf(name));

    // % means "remainder after division": this cycles through colors 0 to 4.
    const colorNumber = personPosition % 5;

    let avatarClasses = "avatar tone-" + colorNumber;
    if (small) {
        avatarClasses += " avatar-small"; // += adds text to the existing string.
    }

    // className connects this element to CSS. aria-hidden hides decorative initials
    // from screen readers because the person's full name appears beside the
    // avatar.
    return (
        <span className={avatarClasses} aria-hidden="true">
            {initials}
        </span>
    );
}
