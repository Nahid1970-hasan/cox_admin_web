/**
 * Header primary action can't live in Redux (non-serializable).
 * Pages call registerAdminHeaderButton from useEffect; LayoutAdmin runs it on click.
 */
let headerButtonHandler = null;

export function registerAdminHeaderButton(fn) {
  headerButtonHandler = typeof fn === "function" ? fn : null;
}

export function runAdminHeaderButton() {
  if (headerButtonHandler) headerButtonHandler();
}

export function clearAdminHeaderButton() {
  headerButtonHandler = null;
}
