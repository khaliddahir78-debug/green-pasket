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

console.log("Analyzing braces in src/main.js...");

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
        // Single line comment ends at newline, so we just break to next line
        break;
      } else if (commentType === 'multi' && char === '*' && nextChar === '/') {
        inComment = false;
        j++;
      }
      continue;
    }

    if (inString) {
      if (char === '\\') {
        j++; // skip next char
      } else if (char === stringChar) {
        inString = false;
      }
      continue;
    }

    // Check for comment starts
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

    // Check for string starts
    if (char === '"' || char === "'" || char === '`') {
      inString = true;
      stringChar = char;
      continue;
    }

    // Trace braces
    if (char === '{') {
      level++;
      if (line.includes('function') || line.includes('=>') || line.includes('class ')) {
        // Log function definition and its brace level
        if (lineNum >= 7730 && lineNum <= 8920) {
          console.log(`Line ${lineNum}: OPEN brace (Level ${level}) -> ${line.trim()}`);
        }
      }
    } else if (char === '}') {
      if (lineNum >= 7730 && lineNum <= 8920) {
        console.log(`Line ${lineNum}: CLOSE brace (Level ${level}) -> ${line.trim()}`);
      }
      level--;
    }
  }

  // Single line comments reset at end of line
  if (inComment && commentType === 'single') {
    inComment = false;
  }
}

console.log("Final level at end of file:", level);
