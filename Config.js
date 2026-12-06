/**
 * Config.js
 * Central configuration for this deployment.
 *
 * Use the Sheet's Initial Setup for per-installation settings.
 * Set an explicit allowlist here only if the deployment needs other facilitators.
 */

const CONFIG = {

  // ── Access control ────────────────────────────────────────────────────────

  /**
   * Google Workspace domain allowed to access protected routes (dashboard, wizard).
   * Example: 'example.com'  →  only foo@example.com accounts are allowed.
   * Set to '' to allow only the owner and ALLOWED_EMAILS.
   */
  ALLOWED_DOMAIN: '',

  /**
   * Specific email addresses allowed access regardless of domain.
   * Useful for testing with a personal Gmail, or granting access to
   * external collaborators who don't have an @example.com account.
   * Example: ['you@gmail.com', 'partner@otherdomain.org']
   */
  ALLOWED_EMAILS: [],

  /**
   * Public routes that skip domain authentication entirely.
   * The library route serves only published snapshots to the deployment audience.
   * 'capture' (table entry) and 'wall' (projector) are public pages too, but
   * every call they make also requires the session's live-capture table key.
   */
  PUBLIC_PAGES: ['library', 'capture', 'wall'],

  // ── Display timezone ──────────────────────────────────────────────────────

  /**
   * IANA timezone name used to display all session times consistently.
   * Times in the Learning Library and input modals are always shown in this
   * timezone, regardless of the viewer's local timezone — important for
   * public Library links shared with attendees in different locations.
   * Example: 'America/Chicago' (Central), 'America/New_York' (Eastern),
   *          'America/Los_Angeles' (Pacific), 'America/Denver' (Mountain)
   */
  DISPLAY_TIMEZONE: 'America/Chicago',

  /** Short label shown after formatted times, e.g. "9:00 AM CT" */
  TIMEZONE_LABEL: 'CT',

  // ── App identity ──────────────────────────────────────────────────────────

  APP_NAME: 'Learning Library Engine',

  // Override in Initial Setup without editing source.
  GEMINI_MODEL: 'gemini-3.8-flash',

  // ── Live capture ──────────────────────────────────────────────────────────

  /**
   * Most live capture may spend on AI per day, in US dollars, across all
   * sessions (photo and poster readings plus grouping suggestions). Each call's
   * cost comes from the tokens Gemini reports and the prices below. 0 turns
   * live-capture AI off.
   */
  CAPTURE_AI_DAILY_BUDGET_USD: 100,

  /**
   * Gemini prices in US dollars per million tokens, used only to keep within
   * the budget above. Check them against your Google AI Studio billing; these
   * are set high on purpose, so the budget errs on the safe side.
   */
  CAPTURE_AI_PRICES_PER_MILLION: { input: 1.5, output: 7.5 },

};
