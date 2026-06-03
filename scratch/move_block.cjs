const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'main.js');
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

console.log("Original lines count:", lines.length);

// We need to trace the exact contents of the lines we want to cut:
// Line 7993 (1-indexed) is index 7992.
// Line 8720 (1-indexed) is index 8719.
// Let's print them first to verify.
console.log("Line 7993 (index 7992):", lines[7992]);
console.log("Line 7994 (index 7993):", lines[7993]);
console.log("Line 8719 (index 8718):", lines[8718]);
console.log("Line 8720 (index 8719):", lines[8719]);
console.log("Line 8721 (index 8720):", lines[8720]);

// Let's extract the block of lines to move: from line 7994 (index 7993) to line 8720 (index 8719)
const blockToMove = lines.slice(7993, 8720); // up to but not including index 8720 (line 8721)

// Now we construct the new file
const newLines = [];

// 1. Copy lines up to index 4359 (line 4360)
// Line 4360 is the closing brace of attachEventListeners
console.log("Line 4360 (index 4359):", lines[4359]);
newLines.push(...lines.slice(0, 4359));

// 2. Insert the moved block here (which puts it inside attachEventListeners)
newLines.push(...blockToMove);

// 3. Insert the closing brace of attachEventListeners (line 4360)
newLines.push(lines[4359]);

// 4. Copy lines from line 4361 (index 4360) to line 7992 (index 7991)
newLines.push(...lines.slice(4360, 7992));

// 5. Insert the closing brace of openArticleModal
newLines.push("}");

// 6. Copy lines from line 8722 (index 8721) onwards
newLines.push(...lines.slice(8721));

console.log("New lines count:", newLines.length);

// Write to main.js
fs.writeFileSync(filePath, newLines.join('\n'), 'utf8');
console.log("Done moving block and rewriting src/main.js successfully!");
