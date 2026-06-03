const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'main.js');
let content = fs.readFileSync(filePath, 'utf8');

const targets = [
  '  console.log("attachEventListeners started!");\r\n',
  '  console.log("attachEventListeners started!");\n',
  '  console.log("Binding headerLoginBtn:", !!headerLoginBtn);\r\n',
  '  console.log("Binding headerLoginBtn:", !!headerLoginBtn);\n',
  '      console.log("headerLoginBtn clicked!");\r\n',
  '      console.log("headerLoginBtn clicked!");\n'
];

let count = 0;
for (const target of targets) {
  if (content.includes(target)) {
    content = content.replace(target, '');
    count++;
  }
}

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Successfully removed ${count} diagnostic console logs!`);
