/** Server-only authorization. Never use the effective user as a visitor identity. */
const AuthService = {
  email: function() {
    return String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  },

  isOwner: function() {
    const email = this.email();
    if (!email) return false;
    const props = PropertiesService.getScriptProperties();
    const owner = props.getProperty('OWNER_EMAIL');
    return !!owner && email === owner.toLowerCase();
  },

  requireSetupOwner_: function() {
    const sheet = SpreadsheetApp.getActiveSpreadsheet();
    const owner = sheet && sheet.getOwner();
    const email = this.email();
    if (!email || !owner || String(owner.getEmail()).toLowerCase() !== email) {
      throw new Error('Only the library owner can change setup. Open Initial Setup from the bound Sheet in My Drive.');
    }
    const props = PropertiesService.getScriptProperties();
    const savedSheet = props.getProperty('MASTER_SPREADSHEET_ID');
    const savedScript = props.getProperty('MASTER_SCRIPT_ID');
    if ((savedSheet && savedSheet !== sheet.getId()) || (savedScript && savedScript !== ScriptApp.getScriptId())) {
      throw new Error('This copy contains another library’s configuration. Start with the clean template.');
    }
  },

  isAuthorized: function() {
    try {
      const email = this.email();
      if (!email) return false;
      if (this.isOwner()) return true;
      if (CONFIG.ALLOWED_EMAILS.some(e => e.toLowerCase() === email)) return true;
      return !!CONFIG.ALLOWED_DOMAIN && email.endsWith('@' + CONFIG.ALLOWED_DOMAIN.toLowerCase());
    } catch (e) {
      return false;
    }
  },

  requireUser: function() {
    if (!this.isAuthorized()) throw new Error('Access denied. Sign in with an authorized facilitator account.');
  }
};
