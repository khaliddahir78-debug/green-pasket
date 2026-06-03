const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'main.js');
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

let level = 0;
let inString = false;
let stringChar = '';
let inComment = false;
let commentType = '';

console.log("Listing top-level functions (at brace level 0 -> 1)...");

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNum = i + 1;

  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    const nextChar = line[j + 1] || '';

    if (inComment) {
      if (commentType === 'single') break;
      if (commentType === 'multi' && char === '*' && nextChar === '/') {
        inComment = false;
        j++;
      }
      continue;
    }

    if (inString) {
      if (char === '\\') {
        j++;
      } else if (char === stringChar) {
        inString = false;
      }
      continue;
    }

    if (char === '/' && nextChar === '/') {
      inComment = true;
      commentType = 'single';
      j++;
      continue;
    }
    if (char === '/' && nextChar === '*') {
      inComment = true;
      commentType = 'multi';
      j++;
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      inString = true;
      stringChar = char;
      continue;
    }

    if (char === '{') {
      level++;
      if (level === 1) {
        console.log(`Line ${lineNum}: Top-level block starts: ${line.trim()}`);
      }
    } else if (char === '}') {
      if (level === 1) {
        console.log(`Line ${lineNum}: Top-level block ends: ${line.trim()}`);
      }
      level--;
    }
  }

  if (inComment && commentType === 'single') {
    inComment = false;
  }
}
