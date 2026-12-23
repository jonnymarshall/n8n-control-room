import { workflow, node, trigger } from '@n8n/workflow-sdk';

// Snapshot of live workflow j5UsLEpbY2xYLLK5, fetched 2026-12-23.
// Parameters and node settings are intentionally kept verbatim from live.
// Regenerate with: scripts/deploy/workflows/snapshot-sdk.sh j5UsLEpbY2xYLLK5 stranded-lock-watch
const liveNodes = [
  {"id": "d1a00000-0000-4000-8000-000000000001", "name": "Every 30 Minutes", "type": "n8n-nodes-base.scheduleTrigger", "typeVersion": 1.4, "position": [0, 0], "parameters": {"rule": {"interval": [{"field": "minutes", "minutesInterval": 30}]}, "misfirePolicy": "skip"}},
  {"id": "d1a00000-0000-4000-8000-000000000002", "name": "Locked Episodes", "type": "n8n-nodes-base.airtable", "typeVersion": 2.2, "position": [220, 0], "alwaysOutputData": true, "parameters": {"authentication": "airtableTokenApi", "operation": "search", "base": {"__rl": true, "mode": "id", "value": "app8Xw9Tq0XLjhmp9", "cachedResultName": "Guy's Take"}, "table": {"__rl": true, "mode": "id", "value": "tbl3uYLIvtB9APZp6", "cachedResultName": "Episodes"}, "returnAll": true, "filterByFormula": "{Workflow Lock}!=''"}, "credentials": {"airtableTokenApi": {"id": "04Sw0cnSlBkB6Y3s", "name": "Airtable [n8n] (PAT)"}}},
  {"id": "d1a00000-0000-4000-8000-000000000003", "name": "Locked Thumbnails", "type": "n8n-nodes-base.airtable", "typeVersion": 2.2, "position": [440, 0], "alwaysOutputData": true, "executeOnce": true, "parameters": {"authentication": "airtableTokenApi", "operation": "search", "base": {"__rl": true, "mode": "id", "value": "app8Xw9Tq0XLjhmp9", "cachedResultName": "Guy's Take"}, "table": {"__rl": true, "mode": "id", "value": "tblkcASzE4DXlxokO", "cachedResultName": "Thumbnails"}, "returnAll": true, "filterByFormula": "{Workflow Lock}!=''"}, "credentials": {"airtableTokenApi": {"id": "04Sw0cnSlBkB6Y3s", "name": "Airtable [n8n] (PAT)"}}},
  {"id": "d1a00000-0000-4000-8000-000000000004", "name": "Locked Publications", "type": "n8n-nodes-base.airtable", "typeVersion": 2.2, "position": [660, 0], "alwaysOutputData": true, "executeOnce": true, "parameters": {"authentication": "airtableTokenApi", "operation": "search", "base": {"__rl": true, "mode": "id", "value": "app8Xw9Tq0XLjhmp9", "cachedResultName": "Guy's Take"}, "table": {"__rl": true, "mode": "id", "value": "tbllWUvhNolvdk3uw", "cachedResultName": "Publications"}, "returnAll": true, "filterByFormula": "{Workflow Lock}!=''"}, "credentials": {"airtableTokenApi": {"id": "04Sw0cnSlBkB6Y3s", "name": "Airtable [n8n] (PAT)"}}},
  {"id": "d1a00000-0000-4000-8000-000000000005", "name": "Find Stale Locks", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [880, 0], "parameters": {"jsCode": "const NL = String.fromCharCode(10);\nconst esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst now = Date.now();\nconst store = $getWorkflowStaticData('global');\nconst reported = (store.reportedLocks = store.reportedLocks || {});\nfor (const k of Object.keys(reported)) {\n  if (now - Number(reported[k] || 0) > 7 * 24 * 60 * 60 * 1000) { delete reported[k]; }\n}\nfunction rowsOf(name) {\n  try { return $(name).all(); } catch (e) { return []; }\n}\nfunction parseTime(lock) {\n  const iso = String(lock).match(/\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:Z|[+-]\\d{2}:?\\d{2})?/);\n  if (iso) { const t = Date.parse(iso[0]); if (!isNaN(t)) return t; }\n  const ms = String(lock).match(/\\b(\\d{13})\\b/);\n  if (ms) return Number(ms[1]);\n  return null;\n}\nfunction fmtAge(ms) {\n  const m = Math.max(1, Math.round(ms / 60000));\n  if (m < 60) return m + ' min';\n  const h = Math.floor(m / 60), r = m % 60;\n  if (h < 48) return h + 'h' + (r ? ' ' + r + 'm' : '');\n  return Math.floor(h / 24) + 'd ' + (h % 24) + 'h';\n}\n// publishing can upload a large video for up to ~80 minutes; content sync can run long too.\nconst THRESHOLDS = { publishing: 150, 'content-sync': 150 };\nconst DEFAULT_THRESHOLD_MIN = 30;\nconst RECOVERY = {\n  metadata: 'Clear Workflow Lock on the episode, then set Status back to Ready for Metadata.',\n  artwork: 'Clear Workflow Lock on the episode, then check Thumbnails and Status. If the four options were not created, set Status back to Approved to regenerate.',\n  'artwork-resuming': 'Clear Workflow Lock on the episode, then set Status back to Approved to regenerate.',\n  'artwork-retry': 'Clear Workflow Lock on the episode, then set Status back to Approved to regenerate.',\n  'thumbnail-pick': 'Clear Workflow Lock on the thumbnail row. Status is still Selected, so the pick queue runs the 1:1 / 9:16 again.',\n  'thumbnail-revision': 'Clear Workflow Lock on the thumbnail row. Status is still Revising, so the revision queue runs it again.',\n  captions: 'Clear Workflow Lock on the thumbnail row. Status is still Captions Done, so the finalise step runs it again.',\n  publishing: 'Clear Workflow Lock on the episode, then set Status back to Ready to Publish to retry.',\n  'content-sync': 'Clear Workflow Lock on the Publications row. With Sync Approved still ticked, the next run retries the apply.',\n  'x-social': 'Clear Workflow Lock on the episode. If Status is still Approved, the social post draft runs again.',\n  'audionauts-post': 'Clear Workflow Lock on the episode. If Status is still Audionauts Post Ready, the draft runs again.'\n};\nconst out = [];\nfunction add(rows, tableLabel, tableId) {\n  for (const it of rows) {\n    const j = (it && it.json) || {};\n    const f = j.fields || {};\n    const lock = String(f['Workflow Lock'] || '').trim();\n    if (!lock || !j.id) continue;\n    const t = parseTime(lock);\n    if (t === null) continue;\n    const ageMs = now - t;\n    const stage = lock.split(/\\s+/)[0] || 'lock';\n    const thresholdMin = THRESHOLDS[stage] || DEFAULT_THRESHOLD_MIN;\n    if (ageMs < thresholdMin * 60000) continue;\n    const key = tableId + ':' + j.id + ':' + lock;\n    if (reported[key]) continue;\n    reported[key] = now;\n    let recordCode = '', title = '', status = '';\n    if (tableId === 'tbl3uYLIvtB9APZp6') {\n      recordCode = f.ID || 'no-id'; title = f.Title || ''; status = f.Status || '';\n    } else if (tableId === 'tblkcASzE4DXlxokO') {\n      const nm = String(f.Name || '');\n      const m = nm.match(/BA-[A-Za-z0-9]{6}/);\n      recordCode = m ? m[0] : 'no-id'; title = nm.replace(/^BA-[A-Za-z0-9]{6}\\s*[·-]?\\s*/, '') || (f.Caption || nm); status = f.Status || '';\n    } else {\n      const nm = String(f.Publication || '');\n      const m = nm.match(/BA-[A-Za-z0-9]{6}/);\n      recordCode = m ? m[0] : 'no-id'; title = nm.replace(/^BA-[A-Za-z0-9]{6}\\s*-\\s*/, '') || nm; status = f['Sync Status'] || '';\n    }\n    const recovery = RECOVERY[stage] || 'Clear Workflow Lock on this row once you are sure no run owns it, then put the stage status back to what the workflow expects.';\n    const line4 = (status ? 'Status: ' + esc(status) + ' · ' : '') + 'Lock: ' + esc(lock) + ' (held ' + fmtAge(ageMs) + ')';\n    const message = [\n      '⚠️ <b>Row still locked</b>',\n      '──────────────',\n      '<code>' + esc(recordCode) + '</code> · ' + esc(title),\n      '',\n      line4,\n      '🟡 ' + recovery\n    ].join(NL);\n    out.push({ json: { message: message, table: tableLabel, recordId: j.id, code: recordCode, stage: stage, ageMinutes: Math.round(ageMs / 60000), lock: lock } });\n  }\n}\nadd(rowsOf('Locked Episodes'), 'Episodes', 'tbl3uYLIvtB9APZp6');\nadd(rowsOf('Locked Thumbnails'), 'Thumbnails', 'tblkcASzE4DXlxokO');\nadd(rowsOf('Locked Publications'), 'Publications', 'tbllWUvhNolvdk3uw');\nreturn out;", "language": "javaScript", "mode": "runOnceForAllItems"}},
  {"id": "d1a00000-0000-4000-8000-000000000006", "name": "Send Lock Alert", "type": "n8n-nodes-base.telegram", "typeVersion": 1.2, "position": [1100, 0], "retryOnFail": true, "maxTries": 4, "waitBetweenTries": 5000, "webhookId": "d1a00000-0000-4000-8000-0000000000aa", "parameters": {"chatId": "-5254203539", "text": "={{ $json.message }}", "additionalFields": {"appendAttribution": false, "parse_mode": "HTML"}}, "credentials": {"telegramApi": {"id": "INjDc84OskDdqiNR", "name": "Telegram [pod21_n8n_agent_bot]"}}}
];

// Node types that start an execution. Everything else is a regular step.
const TRIGGER_TYPES = new Set([
  'n8n-nodes-base.scheduleTrigger',
  'n8n-nodes-base.webhook',
  'n8n-nodes-base.formTrigger',
  'n8n-nodes-base.airtableTrigger',
  'n8n-nodes-base.telegramTrigger',
  'n8n-nodes-base.gmailTrigger',
  'n8n-nodes-base.executeWorkflowTrigger'
]);

const nodesByName = {};
for (const live of liveNodes) {
  const { type, typeVersion, credentials, ...config } = live;
  if (credentials) {
    config.credentials = Object.fromEntries(
      Object.entries(credentials).map(([credentialType, reference]) => [credentialType, { id: reference.id, name: reference.name }])
    );
  }
  nodesByName[live.name] = (TRIGGER_TYPES.has(type) ? trigger : node)({
    type,
    version: typeVersion,
    config,
    output: [{}]
  });
}

// [source, sourceOutputIndex, target, targetInputIndex?]
const connections = [
  ['Every 30 Minutes', 0, 'Locked Episodes'],
  ['Locked Episodes', 0, 'Locked Thumbnails'],
  ['Locked Thumbnails', 0, 'Locked Publications'],
  ['Locked Publications', 0, 'Find Stale Locks'],
  ['Find Stale Locks', 0, 'Send Lock Alert']
];

const strandedLockWatch = workflow(
  "j5UsLEpbY2xYLLK5",
  "Pod21: Stranded Lock Watch"
).settings({
  executionOrder: "v1",
  availableInMCP: true,
  errorWorkflow: "9PMI1kuBjLW2YHwb"
});

for (const live of liveNodes) strandedLockWatch.add(nodesByName[live.name]);
for (const [source, output, target, targetIndex = 0] of connections) {
  strandedLockWatch.connect(nodesByName[source], output, nodesByName[target], targetIndex);
}

export default strandedLockWatch;
