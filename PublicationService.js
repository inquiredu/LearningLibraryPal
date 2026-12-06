/** Stores the last approved participant page in the master spreadsheet. */
const PublicationService = {
  sheetName: 'Published Libraries',

  publishedIds: function() {
    const sheet = StorageService.master().getSheetByName(this.sheetName);
    return new Set(this._ids(sheet).map(row => row[0]).filter(Boolean));
  },

  isPublished: function(sessionId) {
    const sheet = StorageService.master().getSheetByName(this.sheetName);
    return this._row(sheet, sessionId) > 0;
  },

  read: function(sessionId) {
    const sheet = StorageService.master().getSheetByName(this.sheetName);
    const row = this._row(sheet, sessionId);
    if (!row) return null;
    const cells = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];
    if (cells[0] !== sessionId) return null;
    const json = cells.slice(1).filter(Boolean).map(cell => cell.slice(1)).join('');
    return JSON.parse(json);
  },

  publish: function(sessionId) {
    const data = LibraryService.buildLibraryData(sessionId);
    const cells = [sessionId];
    const json = JSON.stringify(data);
    let offset = 0;
    while (offset < json.length) {
      let end = Math.min(offset + 30000, json.length);
      if (/[\uDC00-\uDFFF]/.test(json.charAt(end))) end--;
      // A prefix keeps every chunk as text, even when it starts with "=".
      cells.push(':' + json.slice(offset, end));
      offset = end;
    }
    const master = StorageService.master();
    const sheet = master.getSheetByName(this.sheetName) || master.insertSheet(this.sheetName);
    if (!sheet.getLastRow()) sheet.getRange(1, 1, 1, 2).setValues([['Session ID', 'Approved page (JSON chunks)']]);
    const row = this._row(sheet, sessionId) || sheet.getLastRow() + 1;
    const width = Math.max(sheet.getLastColumn(), cells.length);
    const available = sheet.getMaxColumns();
    if (width > available) sheet.insertColumnsAfter(available, width - available);
    if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 1);
    while (cells.length < width) cells.push('');
    sheet.getRange(row, 1, 1, width).setValues([cells]);
  },

  unpublish: function(sessionId) {
    const sheet = StorageService.master().getSheetByName(this.sheetName);
    const row = this._row(sheet, sessionId);
    if (row) sheet.getRange(row, 1, 1, sheet.getLastColumn()).clearContent();
  },

  _ids: function(sheet) {
    const count = sheet ? sheet.getLastRow() - 1 : 0;
    return count > 0 ? sheet.getRange(2, 1, count, 1).getValues() : [];
  },

  _row: function(sheet, sessionId) {
    const index = this._ids(sheet).findIndex(row => row[0] === sessionId);
    return index === -1 ? 0 : index + 2;
  }
};
