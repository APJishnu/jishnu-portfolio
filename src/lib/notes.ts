/**
 * Content files keep reminders like "[ADD YEAR]" or "[ADD A PERSONAL LINE …]".
 * They stay in the files for you to fill in, and are never shown to visitors.
 */
const NOTE = /\s*\[(?:ADD|[A-Z ]{3,})[^\]]*\]/g;

/** True when the whole string is only a note. */
export const isNote = (s: string) => s.replace(NOTE, "").trim() === "";

/** The string with any notes removed. */
export const withoutNotes = (s: string) => s.replace(NOTE, "").trim();
