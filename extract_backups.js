const fs = require('fs');
const log = fs.readFileSync('C:/Users/cu5to/.gemini/antigravity/brain/aec6b171-5f2f-4201-878c-b46cab8cbd76/.system_generated/logs/overview.txt', 'utf8');

const lines = log.split('\n');
for(let line of lines) {
  try {
    const obj = JSON.parse(line);
    if(obj.tool_calls) {
      for(let call of obj.tool_calls) {
        if(call.name === 'write_to_file' || call.name === 'multi_replace_file_content') {
           const file = JSON.parse(call.args.TargetFile);
           if(file === 'c:\\Users\\cu5to\\LASONORA\\index.html') {
             console.log('Found index.html edit at step', obj.step_index, call.name);
             if(call.name === 'write_to_file') {
                fs.writeFileSync(`backup_index_${obj.step_index}.html`, JSON.parse(call.args.CodeContent));
             } else {
                fs.writeFileSync(`backup_index_chunks_${obj.step_index}.json`, call.args.ReplacementChunks);
             }
           }
           if(file === 'c:\\Users\\cu5to\\LASONORA\\css\\style.css') {
             console.log('Found style.css edit at step', obj.step_index, call.name);
             if(call.name === 'write_to_file') {
                fs.writeFileSync(`backup_style_${obj.step_index}.css`, JSON.parse(call.args.CodeContent));
             }
           }
           if(file === 'c:\\Users\\cu5to\\LASONORA\\js\\main.js') {
             console.log('Found main.js edit at step', obj.step_index, call.name);
             if(call.name === 'write_to_file') {
                fs.writeFileSync(`backup_main_${obj.step_index}.js`, JSON.parse(call.args.CodeContent));
             }
           }
        }
      }
    }
  } catch(e) {}
}
