
const fs = require('fs');
const log = fs.readFileSync('C:/Users/cu5to/.gemini/antigravity/brain/aec6b171-5f2f-4201-878c-b46cab8cbd76/.system_generated/logs/overview.txt', 'utf8');
const lines = log.split('\n');
let lastGoodHTML = '';
let capture = false;
for (const line of lines) {
  if (line.includes('Total Lines:') && line.includes('file:///c:/Users/cu5to/LASONORA/index.html')) {
     capture = true;
     lastGoodHTML = '';
  }
  if (capture) {
    lastGoodHTML += line + '\n';
  }
}
fs.writeFileSync('extracted.txt', lastGoodHTML);

