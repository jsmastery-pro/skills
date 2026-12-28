#!/usr/bin/env node
// Portability / convention guard for the skill suite.
// Run: node scripts/check-portability.mjs   (exit 1 on any violation)
//
// Enforces the cross-tool conventions we standardized so they don't drift:
//  1. Every skill declares `allowed-tools` in frontmatter.
//  2. No skill hardcodes a Claude-only model alias as a spawn directive
//     (`model: "haiku|sonnet|opus|fable"`) — use role words instead.
//     Convention: spawn instructions SET the subagent model explicitly as an
//     action ("set the model explicitly; do not inherit the session model"),
//     phrased in role words (a fast, low-cost tier / a strong model) with the
//     per-tool alias only as an unquoted example — subagents otherwise inherit
//     the (often expensive) main-session model.
//  3. No skill names THE subagent tool in prose ("the Agent tool",
//     "spawn an Agent", "the Task tool") — stay capability-first.
//  4. No non-git shell glue that breaks on PowerShell in a SKILL body
//     (`>/dev/null`, `&& BASE=`, `|| BASE=`) — express base-branch
//     selection as prose (git commands themselves are fine).
//  5. SKILL.md and bundled prompt assets stay within byte budgets — the
//     SKILL body loads into the main context on every invocation, and the
//     prompt assets load into subagent contexts when used.
//  6. Frontmatter `description` stays under 400 characters — every installed
//     skill's description loads into every session.
//  7. Every skill ships its OpenAI Codex adapter (`agents/openai.yaml`)
//     with the `interface:` fields present.
//  8. `allowed-tools` names the subagent tool `Agent`, not the legacy `Task`.
//  9. A marked contract block duplicated across skills stays byte-identical.
// 10. No em or en dash in any instruction file or `description` (the skills teach
//     the no-dash rule, so their own prose follows it). Hyphenated compounds are fine.
//
// Budgets (rule 5) are also reported as utilization on every run, and anything
// above WARN_AT is called out while it is still passing. See BUDGET POLICY below.
//
// Every `.md` under skills/ obeys every rule. The old `templates/` exemption
// existed for five bundled brand design systems; those are gone, and the four
// document templates left are literally the prose the skill emits, so they must
// follow the same style rules as everything else.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Native path: a URL pathname keeps `%20` and gains a leading slash on Windows.
const SKILLS_DIR = fileURLToPath(new URL('../skills', import.meta.url));
// Read with LF endings, so rules and byte budgets match on every OS and checkout.
const readText = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
const violations = [];
const warnings = []; // over WARN_AT but still under budget — visible, not fatal
const sizes = []; // { rel, words, bytes } per .md file, for the word-count report

// Rule 5 budgets. Default is the ceiling for a lean phase skill; overrides
// are grandfathered exceptions — ratchet them DOWN as files shrink, never up.
//
// BUDGET POLICY. A budget is a target with room to work in, not a high-water
// mark. Every ceiling below is set roughly WARN_AT above the file's real size,
// so a normal edit lands green and only genuine growth trips it. Fitting a
// ceiling to the current byte count (what these used to be: four groups sat at
// 98-99.9%, one with 54 bytes to spare) makes the guard fire on every edit, and
// the only way past a guard that always fires is to raise it — which is how a
// budget stops meaning anything. When a path breaches, shrink the files. Raise
// a ceiling only when the path genuinely needs to carry more, and say why.
//
// Utilization is printed on every run, and anything above WARN_AT is called out
// before it breaks, so creep is visible while it is still cheap to fix.
const WARN_AT = 0.9;
const SKILL_BYTE_BUDGET = 32 * 1024;
const SKILL_BYTE_OVERRIDES = {};
const SUPPORT_MD_BYTE_BUDGET = 24 * 1024;
const SUPPORT_MD_OVERRIDES = {};
const DESCRIPTION_CHAR_CAP = 400;
// Keep missing built-in approaches detectable and charge new ones automatically.
const scopeApproaches = new Set([
  'facade.md', 'journey.md', 'skateboard.md', 'tracer-bullet.md',
  ...readdirSync(join(SKILLS_DIR, 'scope/approaches')).filter(name => name.endsWith('.md')),
]);
const HOT_PATH_BUDGETS = [
  {
    // What the main thread reads to talk: router, interview, tool offer, then the
    // completion flow. `tool-discovery.md` is conditional (a new tool was chosen),
    // but a greenfield stack decision always reads it, so it counts here.
    name: 'architect main full-design path',
    budget: 72 * 1024,
    required: [
      'architect/SKILL.md', 'architect/internal/design-conversation.md',
      'architect/internal/tool-discovery.md', 'architect/internal/after-subagent.md',
    ],
  },
  {
    // What the main thread adds at write time. No subagent writes the spec, so
    // this lands on top of the path above; CUMULATIVE_PATHS reports the sum.
    name: 'architect write phase (main thread)',
    budget: 56 * 1024,
    required: ['architect/agent-prompt.md', 'architect/spec-template.md'],
    oneOf: [
      'architect/agent-modes/feature.md',
      'architect/agent-modes/architecture.md',
      'architect/agent-modes/enhancement.md',
      'architect/agent-modes/cross-cutting.md',
    ],
  },
  {
    // A mixed monorepo can read all three routes. Feature overrides can
    // select every approach in one plan. Count each distinct file once.
    name: 'scope plan path',
    budget: 48 * 1024,
    required: [
      'scope/SKILL.md', 'scope/modes/plan.md', 'scope/scope-template.md',
      'scope/modes/plan-greenfield.md', 'scope/modes/plan-brownfield.md', 'scope/modes/plan-monorepo.md',
      ...Array.from(scopeApproaches, name => 'scope/approaches/' + name),
    ],
  },
  {
    name: 'scope replan/add path',
    budget: 25 * 1024,
    required: ['scope/SKILL.md', 'scope/scope-template.md'],
    oneOf: ['scope/modes/replan.md', 'scope/modes/add.md'],
  },
  {
    // The reference-file half of a UI build, checked on its own so a bloated
    // guide is attributable. The full main-thread read is the union group below.
    //
    // Raised 48K -> 52K when the five bundled brand templates were deleted.
    // `ui/generate.md` grew ~2.6KB to carry the derivation rules (accent, neutral
    // ladder, WCAG verification, modular type scale) that those 177KB of templates
    // used to supply by example. A from-scratch UI build now loads ~39KB LESS in
    // total, because no ~43KB template is read behind this path any more. This is
    // a path genuinely needing to carry more, not a ratchet to dodge a breach.
    name: 'develop UI path',
    budget: 52 * 1024,
    required: ['develop/ui-guide.md', 'develop/ui/implementation.md'],
    oneOf: ['develop/ui/mcp.md', 'develop/ui/image.md', 'develop/ui/existing.md', 'develop/ui/generate.md'],
  },
  {
    // Main-thread read for one mode: router + the tool-skills sweep + the
    // greenfield questions + the largest other mode. A new workspace inside an
    // established repo reads greenfield.md on top of the mode it is in.
    //
    // Raised 25K -> 26K when the Agent Skill and MCP consent gate landed in
    // `modes/tool-skills.md`. That gate is required behaviour (nothing may be
    // searched before the engineer agrees), so this path genuinely carries more.
    // Paid for partly by trimming the duplicated Portability block in SKILL.md.
    name: 'audit phase path',
    budget: 26 * 1024,
    required: ['audit/SKILL.md', 'audit/modes/tool-skills.md', 'audit/modes/greenfield.md'],
    oneOf: ['audit/modes/whole-repo.md', 'audit/modes/area.md', 'audit/modes/gapfill.md'],
  },
  {
    // `/audit <area>` with no root context runs whole-repo first, then the area.
    // A new workspace adds greenfield.md, so these modes load together.
    name: 'audit area path without root context',
    budget: 26 * 1024,
    required: [
      'audit/SKILL.md', 'audit/modes/tool-skills.md', 'audit/modes/greenfield.md',
      'audit/modes/area.md', 'audit/modes/whole-repo.md',
    ],
  },
  {
    // First-run setup path reads the router spine plus modes/setup.md; the
    // common write path reads the router alone (SKILL.md budget covers it).
    name: 'test setup path',
    budget: 26 * 1024,
    required: ['test/SKILL.md', 'test/modes/setup.md'],
  },
  {
    // Build path: gate router + post-gate build flow + the larger track guide.
    // The gate-only path (route to /architect) reads SKILL.md alone.
    name: 'develop build path',
    budget: 51 * 1024,
    required: ['develop/SKILL.md', 'develop/flow/build.md'],
    oneOf: ['develop/ui-guide.md', 'develop/logical-guide.md'],
  },
  {
    // The heaviest real read in the suite, and the one the two develop groups
    // above miss: they overlap on ui-guide.md and never sum, so nothing watched
    // what a UI build actually loads into the main thread. This is now the whole
    // read: the brand design templates are gone, so nothing else loads lazily
    // behind it, and `ui/generate.md` derives the system instead of copying one.
    name: 'develop UI build path (full main-thread read)',
    budget: 90 * 1024,
    required: [
      'develop/SKILL.md',
      'develop/flow/build.md',
      'develop/ui-guide.md',
      'develop/ui/implementation.md',
      'develop/checklist.md',
    ],
    oneOf: ['develop/ui/mcp.md', 'develop/ui/image.md', 'develop/ui/existing.md', 'develop/ui/generate.md'],
  },
];

// Everything one run loads into one context, across its phases. Reported, never
// enforced: the phase budgets above already cap each part, and a second ceiling
// over the same files would only fail twice. Each group is a HOT_PATH_BUDGETS
// name; a file in several groups counts once. Reads done inside a subagent do
// not belong here, they never reach the main thread.
const CUMULATIVE_PATHS = [
  {
    name: 'architect full create run (main thread)',
    groups: ['architect main full-design path', 'architect write phase (main thread)'],
  },
];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (entry.endsWith('.md')) check(p);
  }
}

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  return m ? m[1] : '';
}

function check(path) {
  const rel = relative(SKILLS_DIR, path).split(sep).join('/'); // always `/`, the rules match on it
  const text = readText(path);
  const isSkillMd = rel.endsWith('/SKILL.md');

  // Word-count report data (rule 5 companion): track every .md so a size
  // regression on a hot file is visible at a glance, not just on budget breach.
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  sizes.push({ rel, words, bytes: Buffer.byteLength(text, 'utf8') });

  // Rule 1 — allowed-tools on every SKILL.md
  if (isSkillMd && !/^allowed-tools:/m.test(frontmatter(text))) {
    violations.push(`${rel}: missing \`allowed-tools\` in frontmatter`);
  }

  // Rule 8 — the subagent tool is `Agent`. Claude Code renamed `Task` to `Agent`
  // in 2.1.63 and keeps `Task` only as a back-compat alias; declare the real name.
  if (isSkillMd) {
    const at = frontmatter(text).match(/^allowed-tools:\s*(.*)$/m);
    if (at && /\bTask\b/.test(at[1])) {
      violations.push(`${rel}: allowed-tools declares \`Task\` — the subagent tool is now \`Agent\` (Task is a legacy alias)`);
    }
  }

  if (isSkillMd) {
    const skill = rel.split('/')[0];

    // Rule 5 — SKILL.md byte budget
    const budget = SKILL_BYTE_OVERRIDES[skill] ?? SKILL_BYTE_BUDGET;
    const bytes = Buffer.byteLength(text, 'utf8');
    if (bytes > budget) {
      violations.push(`${rel}: ${bytes} bytes exceeds its budget of ${budget} — condense or split before it lands`);
    } else if (bytes / budget > WARN_AT) {
      warnings.push(`${rel}: ${bytes}/${budget} bytes (${(100 * bytes / budget).toFixed(1)}% of budget)`);
    }

    // Rule 6 — description length cap
    const desc = frontmatter(text).match(/^description:\s*"([\s\S]*?)"\s*$/m);
    if (desc && desc[1].length > DESCRIPTION_CHAR_CAP) {
      violations.push(`${rel}: description is ${desc[1].length} chars (cap ${DESCRIPTION_CHAR_CAP}) — it loads into every session`);
    } else if (desc && desc[1].length / DESCRIPTION_CHAR_CAP > WARN_AT) {
      warnings.push(`${rel}: description is ${desc[1].length}/${DESCRIPTION_CHAR_CAP} chars — trim it, it loads into every session`);
    }
    // Rule 10 for the description too. The per-line scan below skips frontmatter,
    // and the description is the most-loaded prose in the suite.
    if (desc && /[—–]/.test(desc[1])) {
      violations.push(`${rel}: description contains an em or en dash — it loads into every session and must obey the no-dash rule`);
    }
  } else {
    // Rule 5 — bundled prompt/guide byte budget
    const budget = SUPPORT_MD_OVERRIDES[rel] ?? SUPPORT_MD_BYTE_BUDGET;
    const bytes = Buffer.byteLength(text, 'utf8');
    if (bytes > budget) {
      violations.push(`${rel}: ${bytes} bytes exceeds its support-file budget of ${budget} — condense or split before it lands`);
    } else if (bytes / budget > WARN_AT) {
      warnings.push(`${rel}: ${bytes}/${budget} bytes (${(100 * bytes / budget).toFixed(1)}% of support-file budget)`);
    }
  }


  const lines = text.split('\n');
  lines.forEach((line, i) => {
    const n = i + 1;
    const fm = isSkillMd && i < 6; // rough frontmatter guard
    if (fm) return;

    // Rule 2 — no hardcoded model-alias spawn directive
    if (/model:\s*"(haiku|sonnet|opus|fable)"/.test(line)) {
      violations.push(`${rel}:${n}: hardcoded model alias — use role words ("a fast, low-cost model" / "a strong model")`);
    }
    // Rule 3 — no tool-naming in prose
    if (/\bthe [`"]?(Agent|Task)[`"]? tool\b/i.test(line) || /spawn an [`"]?Agent\b/i.test(line)) {
      violations.push(`${rel}:${n}: names the subagent tool in prose — stay capability-first ("spawn a subagent")`);
    }
    // Rule 4 — no PowerShell-breaking shell glue in SKILL bodies
    if (isSkillMd && (/>\/dev\/null/.test(line) || /&&\s*BASE=/.test(line) || /\|\|\s*BASE=/.test(line))) {
      violations.push(`${rel}:${n}: non-portable shell glue (\`>/dev/null\`/\`&& BASE=\`) — express base-branch selection as prose`);
    }
    // Rule 10 — the corpus obeys the no-dash rule it teaches. Every skill tells the
    // model to emit no em or en dash; an instruction file full of them is the wrong
    // example, and the model writes in the register of its context. Plain hyphens in
    // compound words and flags are fine, only U+2014 and U+2013 are banned.
    if (/[—–]/.test(line)) {
      violations.push(`${rel}:${n}: contains an em or en dash — the skills mandate no dashes, so their own prose carries none (use a comma, a colon, or parentheses)`);
    }
  });
}

walk(SKILLS_DIR);

// Rule 5b — aggregate hot-path budgets. These model the largest combination
// a normal run should need after router files load their selected references.
for (const group of HOT_PATH_BUDGETS) {
  let bytes = 0;
  group.files = [...group.required];
  for (const rel of group.required) {
    bytes += Buffer.byteLength(readText(join(SKILLS_DIR, rel)), 'utf8');
  }
  if (group.oneOf) {
    let largest = 0;
    let largestRel = '';
    for (const rel of group.oneOf) {
      const size = Buffer.byteLength(readText(join(SKILLS_DIR, rel)), 'utf8');
      if (size > largest) {
        largest = size;
        largestRel = rel;
      }
    }
    bytes += largest;
    group.files.push(largestRel);
    group.detail = ` (largest optional: ${largestRel})`;
  }
  group.bytes = bytes;
  if (bytes > group.budget) {
    violations.push(`${group.name}: ${bytes} bytes exceeds hot-path budget of ${group.budget}${group.detail ?? ''}`);
  } else if (bytes / group.budget > WARN_AT) {
    warnings.push(
      `${group.name}: ${bytes}/${group.budget} bytes (${(100 * bytes / group.budget).toFixed(1)}% of budget) — shrink it before it breaks`
    );
  }
}

// Rule 9 — shared contract blocks stay byte-identical across the skills that
// carry them. Skills install as independent folders, so a rule two skills must
// both obey cannot live in one shared file; it is duplicated on purpose and
// pinned here instead. At least two skills must carry each block.
const CONTRACT_BLOCK = /<!-- ([A-Z-]+):START[^>]*-->([\s\S]*?)<!-- \1:END -->/g;
const contracts = new Map(); // name -> [{ rel, body }]
for (const s of sizes) {
  const text = readText(join(SKILLS_DIR, s.rel));
  for (const [, name, body] of text.matchAll(CONTRACT_BLOCK)) {
    if (!contracts.has(name)) contracts.set(name, []);
    contracts.get(name).push({ rel: s.rel, body: body.trim() });
  }
}
for (const [name, copies] of contracts) {
  if (copies.length < 2) {
    violations.push(`${copies[0].rel}: contract block \`${name}\` appears only once — inline it or add its counterpart`);
    continue;
  }
  const [first, ...rest] = copies;
  for (const other of rest) {
    if (other.body !== first.body) {
      violations.push(
        `contract block \`${name}\` has drifted: ${first.rel} and ${other.rel} differ — they must stay byte-identical`
      );
    }
  }
}

// Rule 7 — every skill ships its OpenAI Codex adapter
for (const entry of readdirSync(SKILLS_DIR)) {
  const dir = join(SKILLS_DIR, entry);
  if (!statSync(dir).isDirectory()) continue;
  const adapter = join(dir, 'agents', 'openai.yaml');
  if (!existsSync(adapter)) {
    violations.push(`${entry}: missing agents/openai.yaml (OpenAI Codex adapter)`);
  } else {
    const y = readText(adapter);
    for (const field of ['interface:', 'display_name:', 'short_description:', 'default_prompt:']) {
      if (!y.includes(field)) violations.push(`${entry}/agents/openai.yaml: missing \`${field.replace(':', '')}\` field`);
    }
  }
}

const failed = violations.length > 0;
if (failed) {
  console.error(`Portability check FAILED (${violations.length}):\n` + violations.map(v => '  - ' + v).join('\n'));
  // Set the code and let node exit on its own once stdio has drained.
  // `process.exit()` tears the process down before a large buffered write to a
  // pipe has flushed, which silently truncated this list under `| grep` and in CI.
  process.exitCode = 1;
}

if (!failed) {
// Word-count report — the heaviest instruction files (templates excluded; they
// are reference data), so a creeping size regression is visible before it breaks
// a budget. Loading cost tracks words as much as bytes.
const report = sizes
  .sort((a, b) => b.bytes - a.bytes)
  .slice(0, 15);
const pad = Math.max(...report.map(s => s.rel.length));
console.log('\nHeaviest instruction files (words · bytes):');
for (const s of report) {
  console.log(`  ${s.rel.padEnd(pad)}  ${String(s.words).padStart(5)} w · ${String(s.bytes).padStart(6)} b`);
}

// Hot-path utilization — what each real run loads, against its budget. A budget
// with no daylight in it is a tripwire, not a budget, so show the daylight.
const hpPad = Math.max(...HOT_PATH_BUDGETS.map(g => g.name.length));
console.log('\nHot-path budgets (bytes used / budget · utilization):');
for (const g of HOT_PATH_BUDGETS) {
  const pct = (100 * g.bytes) / g.budget;
  const flag = pct > 100 * WARN_AT ? '  <-- shrink this' : '';
  console.log(
    `  ${g.name.padEnd(hpPad)}  ${String(g.bytes).padStart(6)} / ${String(g.budget).padStart(6)}  ${pct.toFixed(1).padStart(5)}%${flag}`
  );
}

console.log('\nCumulative reads across phases (reported only, no budget):');
for (const { name, groups } of CUMULATIVE_PATHS) {
  const files = new Set(groups.flatMap(g => HOT_PATH_BUDGETS.find(h => h.name === g).files));
  const bytes = [...files].reduce((sum, rel) => sum + Buffer.byteLength(readText(join(SKILLS_DIR, rel)), 'utf8'), 0);
  console.log(`  ${name}  ${bytes} bytes in ${files.size} files`);
}

if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length}) — under budget, over ${100 * WARN_AT}%, fix before they fail:`);
  for (const w of warnings) console.log('  - ' + w);
}

console.log('\nPortability check passed — all skills follow the cross-tool conventions.');
}
