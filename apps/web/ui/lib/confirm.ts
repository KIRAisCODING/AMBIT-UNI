/**
 * Confirmation for irreversible actions.
 *
 * Notes, tasks and permanently-deleted captures are removed with a hard DELETE
 * (no trash, no undo), so the click must not be able to destroy data on its own.
 * `window.confirm` is used deliberately: it is modal at the browser level, works
 * on touch, and cannot be dismissed by a stray click on the page behind it.
 *
 * If a browser blocks or stubs confirm(), the answer is `false` — refusing the
 * action is the safe failure mode. (The previous copy of this helper in Sidebar
 * defaulted to `true`, which would delete on a blocked dialog.)
 */
export function safeConfirm(message: string): boolean {
  try {
    return window.confirm(message);
  } catch (error) {
    console.warn("confirm() unavailable, refusing the action:", error);
    return false;
  }
}
