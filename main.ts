// Writes the entry text: one Google Sheets formula that harvests every
// email address hiding in a column of messy notes, deduped and lowercased,
// with a tiny example, a when-to-use line and an error checklist.
// Gate: UTF-8, 1-1000 characters.
import { mkdirSync, writeFileSync } from 'node:fs';

const text = `Harvest Every Email From Messy Notes (Google Sheets)

Paste in B2; notes in A2:A500:
=TEXTJOIN(", ",TRUE,UNIQUE(ARRAYFORMULA(LOWER(IFERROR(REGEXEXTRACT(A2:A500,"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}"),"")))))

Example
A2  Call Ana <ana@shop.co> re: refund
A3  no email — try her phone
A4  BOB@x.io (new)
A5  ana@shop.co again
B2 returns: ana@shop.co, bob@x.io

When: 500 CRM notes hide the addresses you need — get the clean, deduped, paste-ready mailing list in seconds, not an hour of copying by hand.

Error checklist
• Range: notes past row 500 are missed — extend A500. Blank/no-email rows skip safely (IFERROR blanks them, TEXTJOIN ignores blanks).
• One per cell: only a note's first email is taken; split notes holding two.
• Duplicates: removed case-insensitively (LOWER before UNIQUE), first-seen order kept — see A5, A4.
• Broken addresses: one split by a space or line break won't match; a trailing period is excluded.
• Sheets only: older Excel has no REGEXEXTRACT.
`;

const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim() === '') {
  throw new Error(`entry text gate failed: ${chars} chars`);
}
const outDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', text, 'utf8');
