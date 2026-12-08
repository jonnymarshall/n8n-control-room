import { workflow, node, trigger } from '@n8n/workflow-sdk';

// Snapshot of live workflow RATBwwfOlRDPDHeN, fetched 2026-12-07.
// Parameters and node settings are intentionally kept verbatim from live.
// Regenerate with: scripts/deploy/workflows/snapshot-sdk.sh RATBwwfOlRDPDHeN guys-take-publish-readiness
const liveNodes = [
  {"id": "f8000000-0000-4000-8000-000000000001", "name": "Publish Readiness Nudge", "type": "n8n-nodes-base.airtableTrigger", "typeVersion": 1, "position": [0, 300], "retryOnFail": true, "maxTries": 5, "waitBetweenTries": 5000, "parameters": {"pollTimes": {"item": [{"mode": "everyMinute"}]}, "authentication": "airtableTokenApi", "baseId": {"__rl": true, "mode": "id", "value": "app8Xw9Tq0XLjhmp9", "cachedResultName": "Guy's Take"}, "tableId": {"__rl": true, "mode": "id", "value": "tbl3uYLIvtB9APZp6", "cachedResultName": "Episodes"}, "triggerField": "Last Modified Time", "additionalFields": {"viewId": "viwcMtlZm687luVei"}}, "credentials": {"airtableTokenApi": {"id": "04Sw0cnSlBkB6Y3s", "name": "Airtable [n8n] (PAT)"}}},
  {"id": "f8000000-0000-4000-8000-000000000002", "name": "Build Checklist", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [240, 300], "parameters": {"mode": "runOnceForAllItems", "jsCode": "const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst NL = String.fromCharCode(10);\n// 2026-11-12: the scheduler and publisher write Status on this same row too\n// (Publishing, Scheduled to Publish, Published), and every one of those writes\n// re-fires this poller. Once the row is past the handover the checklist is\n// noise, so skip it rather than tell Jonny to set a status he already set.\nconst HANDED_OVER = ['Ready to Publish', 'Publishing', 'Scheduled to Publish', 'Publishing Failed', 'Partially Published', 'Published', 'Suspended'];\nconst out = [];\n// 2026-12-07: the trigger watches Last Modified Time, so ANY edit to the row\n// (a caption fix, a status touch, another workflow's write) wakes this poller\n// and re-sends an identical checklist. Remember what was last sent per record\n// and skip an unchanged repeat. The signature is the checklist content only, so\n// a real change (an item turns ✅, the title or release date moves) still sends.\nconst store = $getWorkflowStaticData('global');\nconst sent = (store.checklistSent && typeof store.checklistSent === 'object') ? store.checklistSent : {};\nfor (const it of $input.all()) {\n  const row = it.json || {};\n  const f = row.fields || row;\n  const status = String(f.Status || '').trim();\n  if (HANDED_OVER.indexOf(status) !== -1) continue;\n  const has = v => String(v == null ? '' : v).trim().length > 0;\n  const items = [];\n  const add = (ok, label) => items.push((ok ? '✅ ' : '⚠️ ') + label);\n  add(has(f.Title), 'Title');\n  add(has(f.Summary), 'Summary');\n  add(has(f.Chapters), 'Chapters');\n  add(has(f['Thumbnail Caption']), 'Thumbnail caption');\n  add(Number(f['1x1 Thumbnail Count'] || 0) > 0, '1:1 artwork');\n  const res = String(f['Video Resolution'] || '').trim();\n  add(f['Video Quality OK'] === true, res ? 'Video ' + esc(res) : 'Video quality measured');\n  const rel = String(f['Release Date'] || '').slice(0, 10);\n  add(!!rel, rel ? 'Release date ' + esc(rel) : 'Release date');\n  const id = f.ID || f.id || row.id || 'no-id';\n  const sig = (f.Title || '') + ' | ' + items.join(' | ');\n  const prev = sent[row.id || f.ID];\n  if (prev && prev.sig === sig) { continue; }\n  const text = [\n    '🟡 <b>Ready to publish?</b>',\n    '',\n    '<code>' + esc(id) + '</code> · ' + esc(f.Title || '(untitled)'),\n    '',\n    items.join(NL),\n    '',\n    'That is everything the publisher needs. Nothing moves until you say so.',\n    '',\n    '🟡 Reply <i>publish it</i> and I will set Status = Ready to Publish, or set it yourself in Airtable.',\n    '',\n    '⚙️ <code>' + $workflow.id + '</code> · exec <code>' + $execution.id + '</code>'\n  ].join(NL);\n  out.push({ json: { text: text, recordId: row.id || f.ID || id, sig: sig } });\n}\nreturn out;"}},
  {"id": "f8000000-0000-4000-8000-000000000003", "name": "Send Checklist", "type": "n8n-nodes-base.telegram", "typeVersion": 1.2, "position": [480, 300], "retryOnFail": true, "maxTries": 5, "waitBetweenTries": 5000, "webhookId": "1b41d88a-734e-4be8-862a-421ad6979012", "parameters": {"chatId": "-5254203539", "text": "={{ $json.text }}", "additionalFields": {"appendAttribution": false, "parse_mode": "HTML"}}, "credentials": {"telegramApi": {"id": "INjDc84OskDdqiNR", "name": "Telegram [pod21_n8n_agent_bot]"}}},
  {"id": "8f1e6c2a-e1da-46f3-bb09-2d1c1cc00faf", "name": "Remember Checklist", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [720, 300], "parameters": {"mode": "runOnceForAllItems", "jsCode": "// Why Code: n8n static data is written from code, and this has to record exactly\n// what Build Checklist decided to send so a later poll can skip an identical\n// repeat. Runs after Send Checklist, so a failed send records nothing and the\n// nudge is not lost.\nconst store = $getWorkflowStaticData('global');\nif (!store.checklistSent || typeof store.checklistSent !== 'object') store.checklistSent = {};\nconst sent = store.checklistSent;\nconst now = Date.now();\nfor (const it of $input.all()) {\n  const j = it.json || {};\n  if (j.recordId && j.sig) sent[j.recordId] = { sig: j.sig, at: now };\n}\n// Keep it small: anything older than 60 days, and all but the newest 300.\nconst cutoff = now - 60 * 24 * 60 * 60 * 1000;\nconst keep = Object.keys(sent)\n  .filter(k => sent[k] && sent[k].at >= cutoff)\n  .sort((a, b) => sent[b].at - sent[a].at)\n  .slice(0, 300);\nfor (const k of Object.keys(sent)) if (keep.indexOf(k) === -1) delete sent[k];\nreturn $input.all();"}}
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
  ['Publish Readiness Nudge', 0, 'Build Checklist'],
  ['Build Checklist', 0, 'Send Checklist'],
  ['Send Checklist', 0, 'Remember Checklist']
];

const guysTakePublishReadiness = workflow(
  "RATBwwfOlRDPDHeN",
  "BA - Publish Readiness View Entered > Telegram Checklist"
).settings({
  errorWorkflow: "9PMI1kuBjLW2YHwb",
  executionOrder: "v1",
  callerPolicy: "workflowsFromSameOwner",
  availableInMCP: true
});

for (const live of liveNodes) guysTakePublishReadiness.add(nodesByName[live.name]);
for (const [source, output, target, targetIndex = 0] of connections) {
  guysTakePublishReadiness.connect(nodesByName[source], output, nodesByName[target], targetIndex);
}

export default guysTakePublishReadiness;
