import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const plugins = [
  ["show-hidden-channels", "Show No Access placeholders in the native channel list.", {
    preview: true, warning: "Single-account preview. Changes local channel records and blocks requests for locked rows. Windows testing pending."
  }],
  ["monofit", "Adjust sidebar, member list and profile widths for monospace fonts."],
  ["vc-narrator", "Announce voice activity with Windows text-to-speech.", {
    warning: "Requires a native Windows speech helper."
  }],
  ["no-member-accessories-lite", "Hide nameplates, clan tags, avatar decorations, name styles and profile effects locally.", {
    repo: "no-member-accessories-sunbird", path: "no-member-accessories-lite/dist/",
    warning: "Requires Sunbird 0.9.0. Uses Discord API read and write permissions to filter incoming responses. Restart after enabling (Restart Now in Sunbird's prompt); cache refresh runs automatically after startup."
  }],
  ["member-count", "Member Count (Stacked): separate online and total rows in server tooltips.", {
    repo: "sunbird", prefix: "member-count-stacked-", path: "plugins/member-count/dist/",
    platform: "desktop", warning: "Shares the member-count ID with the bundled plugin. Choose one source. If Install does not click, type Stacked in catalog search first (hides the official card sharing the button ID)."
  }]
];

function entry([name, description, options = {}]) {
  const { repo = `${name}-sunbird`, path = "", asset, platform = "windows-x86_64",
    prefix = "", preview = false, warning } = options;
  const format = path || asset ? "wasm" : "js";
  const file = `${name}.${format}`;
  const releases = JSON.parse(execFileSync("gh", ["api", `repos/Shanlayz/${repo}/releases?per_page=100`],
    { encoding: "utf8", maxBuffer: 8_000_000 }));
  const latest = releases.filter(r => !r.draft && (preview || !r.prerelease)
    && r.tag_name.startsWith(prefix) && /^v\d+\.\d+\.\d+$/.test(r.tag_name.slice(prefix.length)))
    .sort((a, b) => b.tag_name.localeCompare(a.tag_name, "en", { numeric: true }))[0];
  assert(latest, `No eligible release for ${name}`);
  const version = latest.tag_name.slice(prefix.length + 1);
  const url = asset
    ? `https://github.com/Shanlayz/${repo}/releases/download/${latest.tag_name}/${asset}`
    : `https://raw.githubusercontent.com/Shanlayz/${repo}/${latest.tag_name}/${path}${file}`;
  const bytes = execFileSync("curl", ["-fsSL", "--retry", "3", url], { maxBuffer: 16_000_000 });
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  assert.equal(latest.assets.find(a => a.name === file)?.digest, `sha256:${sha256}`, file);
  if (format === "js") assert.equal(bytes.toString().match(/^\/\/ @version (\S+)/m)?.[1], version);
  else assert.equal(bytes.subarray(0, 4).toString(), "\0asm");
  console.log(name, version, sha256);
  return { name, version, description, warning, platform, format, url, sha256 };
}

writeFileSync("external.json", JSON.stringify(plugins.map(entry), null, 2) + "\n");
