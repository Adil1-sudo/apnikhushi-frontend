const STORAGE_KEY = 'sc_remembered_login';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds

/**
 * Save the email so it can be pre-filled on next visit.
 * Always saved for 30 days — regardless of the "Remember me" checkbox.
 */
export const saveRememberedEmail = (email) => {
  if (!email) return;
  const payload = {
    email,
    savedAt: Date.now()
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) { /* ignore quota errors */ }
};

/**
 * Load the saved email if it's still within the 30-day window.
 * Returns empty string if expired or not present.
 */
export const loadRememberedEmail = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return '';
    const { email, savedAt } = JSON.parse(raw);
    if (!email || !savedAt) return '';
    if (Date.now() - savedAt > THIRTY_DAYS_MS) {
      localStorage.removeItem(STORAGE_KEY);
      return '';
    }
    return email;
  } catch (_) {
    return '';
  }
};

/**
 * Clear the remembered email (call on explicit logout if you want to reset).
 * Note: logout does NOT clear this by default — the email stays pre-fillable.
 */
export const clearRememberedEmail = () => {
  localStorage.removeItem(STORAGE_KEY);
};