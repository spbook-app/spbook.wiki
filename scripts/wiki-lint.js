const fs = require("fs");
const path = require("path");

const WIKI_DIR = process.env.WIKI_DIR ?? ".";
const IGNORE_DIRS = new Set(["node_modules", ".git", "scripts"]);
const FORBIDDEN_PATTERNS = [
  {
    pattern: /^## Customer\s*$/m,
    message: "Use '## Party' instead of '## Customer'",
  },
  {
    pattern: /^## Supplier\s*$/m,
    message: "Use '## Party' instead of '## Supplier'",
  },
  {
    pattern: /type Customer\s*=/,
    message: "Use 'type Party' instead of 'type Customer'",
  },
  {
    pattern: /type Supplier\s*=/,
    message: "Use 'type Party' instead of 'type Supplier'",
  },
  {
    pattern: /\bcustomerId\b/,
    message: "Use 'partyId' instead of 'customerId'",
  },
  {
    pattern: /\bsupplierId\b/,
    message: "Use 'partyId' instead of 'supplierId'",
  },
];
const PURPOSE_OPTIONAL = new Set(["Home.md", "Project-Overview.md"]);
const RELATED_PAGES_OPTIONAL = new Set(["Home.md"]);

const issues = [];

function getAllMarkdownFiles(dir) {
  const entries = fs.readdirSync(dir);
  let results = [];

  for (const entry of entries) {
    // ⛔ skip ignored directories
    if (IGNORE_DIRS.has(entry)) continue;

    const fullPath = path.join(dir, entry);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      results = results.concat(getAllMarkdownFiles(fullPath));
    } else if (path.extname(fullPath) === ".md") {
      results.push(fullPath);
    }
  }

  return results;
}

function fileExistsForLink(link, allFiles) {
  const normalized = link.replace(/^\.\//, "").replace(/\.md$/, "");

  return allFiles.some((file) => {
    const name = path.basename(file, ".md");
    return name === normalized;
  });
}

function lintFile(filePath, allFiles) {
  const content = fs.readFileSync(filePath, "utf-8");
  const fileName = path.basename(filePath);

  // Rule 1: Must contain Purpose
  if (!PURPOSE_OPTIONAL.has(fileName) && !content.includes("## Purpose")) {
    issues.push({
      file: fileName,
      message: "Missing '## Purpose' section",
    });
  }

  // Rule 2: Must contain Related Pages
  if (!RELATED_PAGES_OPTIONAL.has(fileName) && !content.includes("## Related Pages")) {
    issues.push({
      file: fileName,
      message: "Missing '## Related Pages' section",
    });
  }

  // Rule 3: Forbidden terms
  FORBIDDEN_PATTERNS.forEach(({ pattern, message }) => {
    if (pattern.test(content)) {
      issues.push({
        file: fileName,
        message,
      });
    }
  });

  // Rule 4: Validate markdown links
  const linkRegex = /\[[^\]]+\]\(([^)]+)\)/g;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    const link = match[1];

    // Skip external links
    if (link.startsWith("http")) continue;

    if (!fileExistsForLink(link, allFiles)) {
      issues.push({
        file: fileName,
        message: `Broken link: (${link})`,
      });
    }
  }
}

function main() {
  if (!fs.existsSync(WIKI_DIR)) {
    console.error(`❌ Directory not found: ${WIKI_DIR}`);
    process.exit(1);
  }

  const files = getAllMarkdownFiles(WIKI_DIR);

  files.forEach((file) => {
    lintFile(file, files);
  });

  if (issues.length === 0) {
    console.log("✅ Wiki lint passed");
    process.exit(0);
  }

  console.log("❌ Wiki lint failed:\n");

  issues.forEach((issue) => {
    console.log(`- ${issue.file}: ${issue.message}`);
  });

  process.exit(1);
}

main();
