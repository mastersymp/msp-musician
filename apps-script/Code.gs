/**
 * MSP Musician: problem reports.
 * The app sends each "Report a problem" form here, and this script emails it
 * to the Google account that deploys it. It can also keep a log in a Google Sheet.
 *
 * Deploy: Deploy > New deployment > Web app
 *   Execute as: Me    Who has access: Anyone
 * Then put the Web app URL in contact.json as "reportUrl".
 */

// Optional: paste a Google Sheet's ID here to keep a log of every report.
const SHEET_ID = '';
// Most reports one device can send in an hour (stops accidental floods).
const MAX_PER_HOUR = 5;
// Most reports from everyone together in an hour (a sender can fake the device name).
const MAX_ALL_PER_HOUR = 20;

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.app !== 'MSP Musician' || d.kind !== 'problem') return out_({ ok: false, error: 'bad request' });
    if (d.website) return out_({ ok: true }); // hidden field that only bots fill in
    const msg = clip_(d.message, 4000);
    if (!msg) return out_({ ok: false, error: 'empty' });

    const cache = CacheService.getScriptCache();
    const key = 'n_' + clip_(d.device || 'x', 80).replace(/\W/g, '');
    const n = +(cache.get(key) || 0);
    if (n >= MAX_PER_HOUR) return out_({ ok: false, error: 'too many reports, try later' });
    const allKey = 'all_' + Utilities.formatDate(new Date(), 'GMT', 'yyyyMMddHH');
    const total = +(cache.get(allKey) || 0);
    if (total >= MAX_ALL_PER_HOUR) return out_({ ok: false, error: 'too many reports, try later' });
    cache.put(key, String(n + 1), 3600);
    cache.put(allKey, String(total + 1), 3700);

    const where = clip_(d.where, 60) || 'Not given';
    const body = [
      'Problem report from MSP Musician', '',
      'Where: ' + where, '',
      'What went wrong:', msg, '',
      d.steps ? 'What they were doing:\n' + clip_(d.steps, 2000) + '\n' : '',
      'From: ' + (clip_(d.name, 100) || '–'),
      d.details ? '\n--- Details ---\n' + clip_(d.details, 3000) : ''
    ].filter(x => x !== '').join('\n');

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: 'MSP Musician problem: ' + where,
      body: body
    });

    if (SHEET_ID) {
      SpreadsheetApp.openById(SHEET_ID).getSheets()[0].appendRow([
        new Date(), where, msg, clip_(d.steps, 2000), clip_(d.name, 100), clip_(d.details, 3000)
      ]);
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

// Opening the URL in a browser shows this, so you can check it's deployed.
function doGet() {
  return out_({ ok: true, app: 'MSP Musician reports' });
}

// Run this once from the editor to allow sending email (Google asks for permission).
function testEmail() {
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'MSP Musician reports: test', 'The report script can send you email.');
}

function clip_(s, n) { return String(s == null ? '' : s).trim().slice(0, n); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
