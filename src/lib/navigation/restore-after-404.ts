const RESTORE_AFTER_404_KEY = "videomvp-restore-after-404"

export function markRestoreAfter404() {
  if (typeof sessionStorage !== "undefined") {
    sessionStorage.setItem(RESTORE_AFTER_404_KEY, "1")
  }
}

export function consumeRestoreAfter404(): boolean {
  if (typeof sessionStorage === "undefined") return false
  if (sessionStorage.getItem(RESTORE_AFTER_404_KEY) !== "1") return false
  sessionStorage.removeItem(RESTORE_AFTER_404_KEY)
  return true
}
