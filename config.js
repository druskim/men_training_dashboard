// ============================================================
//  CONFIGURATION — Men's National Team dashboard
//  index.html is copied here from the women's dashboard by its nightly sync
//  (sync_hr_data.py), so only this file, roster.json and hr_data.csv belong to the men.
// ============================================================

const CONFIG = {
  TEAM_NAME: "Men's National Team",
  ARCHIVE_URL: null,   // no 2025–26 archive for the men

  // Men's rows of the shared SharePoint HR export, split off by sync_hr_data.py
  HR_CSV_URL: 'https://raw.githubusercontent.com/druskim/men_training_dashboard/main/hr_data.csv',

  // Talent pool being tracked, plus any spelling variants ("variant": "Canonical Name").
  // This replaces the IPP workbook as the roster. Edit it here; the sync reads it too.
  ROSTER_URL: 'roster.json',

  // No IPPs for the men yet (the IPP section stays blank)
  IPP_XLSX_URL: null,
  IPP_HISTORY_URL: null,

  // No men's Yearly Training Plan yet: hours show with no target or phase
  YTP_XLSX_URL: null,
  TARGET_BASE_HOURS: 10,
  DELOAD_FACTOR: 0.8,
  LOAD_THRESHOLD_HOURS: 10,

  // Men's weekly questionnaire (Google Sheet shared as "Anyone with the link can view"):
  // https://docs.google.com/spreadsheets/d/<SHEET_ID>/export?format=csv
  // Its questions must be in the same order as the women's form. null = not set up yet.
  QUESTIONNAIRE_URL: null,

  REFRESH_MINUTES: 15,
  TREND_WEEKS: 12,
  SEASON_START: '2026-11-01',
};
