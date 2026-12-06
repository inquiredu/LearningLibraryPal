/** Explicit spreadsheet access works in both web-app and bound-Sheet execution. */
const StorageService = {
  master: function() {
    const props = PropertiesService.getScriptProperties();
    const id = props.getProperty('MASTER_SPREADSHEET_ID');
    const project = props.getProperty('MASTER_SCRIPT_ID');
    if (id && (!project || project === ScriptApp.getScriptId())) return SpreadsheetApp.openById(id);
    throw new Error('Library setup is incomplete. Open Initial Setup from the bound Google Sheet and save.');
  }
};
