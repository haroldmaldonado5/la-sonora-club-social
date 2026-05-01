const fs = require('fs');
const log = fs.readFileSync('C:/Users/cu5to/.gemini/antigravity/brain/aec6b171-5f2f-4201-878c-b46cab8cbd76/.system_generated/logs/overview.txt', 'utf8');
const lines = log.split('\n');
let content = '';
for(let line of lines) {
  if (line.includes('"step_index":141')) {
    content = line;
  }
}
fs.writeFileSync('step141.txt', content);
