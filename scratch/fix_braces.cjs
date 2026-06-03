const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'main.js');
let content = fs.readFileSync(filePath, 'utf8');

// We want to replace the duplicate brace. Let's make sure it handles both \r\n and \n.
const target1 = '}\r\n}\r\n\r\n// --- CONFIGURATOR UTILITY ---';
const replacement1 = '}\r\n\r\n// --- CONFIGURATOR UTILITY ---';

const target2 = '}\n}\n\n// --- CONFIGURATOR UTILITY ---';
const replacement2 = '}\n\n// --- CONFIGURATOR UTILITY ---';

if (content.includes(target1)) {
  content = content.replace(target1, replacement1);
  console.log("Replaced using CRLF target.");
} else if (content.includes(target2)) {
  content = content.replace(target2, replacement2);
  console.log("Replaced using LF target.");
} else {
  console.log("Target not found. Let's inspect around the area.");
  const index = content.indexOf('// --- CONFIGURATOR UTILITY ---');
  if (index !== -1) {
    console.log("Found Configurator Utility comment. Surrounding text:");
    console.log(JSON.stringify(content.substring(index - 50, index + 50)));
  } else {
    console.log("Configurator Utility comment not found!");
  }
}

fs.writeFileSync(filePath, content, 'utf8');
console.log("Brace fix script execution finished.");
