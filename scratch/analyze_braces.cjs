const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'main.js');
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');

let level = 0;
let inString = false;
let stringChar = '';
let inComment = false;
let commentType = ''; // 'single' or 'multi'

console.log("Analyzing braces in src/main.js (Lines 7700-8020)...");

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNum = i + 1;

  // Let's analyze character by character
  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    const nextChar = line[j + 1] || '';

    // Handle comments and strings
    if (inComment) {
      if (commentType === 'single') {
        break;
      } else if (commentType === 'multi' && char === '*' && nextChar === '/') {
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
      if (lineNum >= 7700 && lineNum <= 8020) {
        console.log(`Line ${lineNum}: OPEN brace (Level ${level}) -> ${line.trim()}`);
      }
    } else if (char === '}') {
      if (lineNum >= 7700 && lineNum <= 8020) {
        console.log(`Line ${lineNum}: CLOSE brace (Level ${level}) -> ${line.trim()}`);
      }
      level--;
    }
  }

  if (inComment && commentType === 'single') {
    inComment = false;
  }
}
