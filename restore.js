const fs = require('fs');

function applyChunks(filename, chunksFile) {
    let content = fs.readFileSync(filename, 'utf8');
    let lines = content.split('\n');
    let chunks = JSON.parse(JSON.parse(fs.readFileSync(chunksFile, 'utf8')));
    
    // Sort chunks in descending order by StartLine to avoid shifting issues
    chunks.sort((a, b) => b.StartLine - a.StartLine);
    
    for (let chunk of chunks) {
        let replacementLines = chunk.ReplacementContent.split('\n');
        lines.splice(chunk.StartLine - 1, chunk.EndLine - chunk.StartLine + 1, ...replacementLines);
    }
    
    fs.writeFileSync(filename, lines.join('\n'));
}

// Start from step 103
fs.copyFileSync('backup_index_103.html', 'index.html');

try {
    applyChunks('index.html', 'backup_index_chunks_121.json');
} catch(e) { console.error('Failed 121', e); }

try {
    applyChunks('index.html', 'backup_index_chunks_131.json');
} catch(e) { console.error('Failed 131', e); }

try {
    applyChunks('index.html', 'backup_index_chunks_144.json');
} catch(e) { console.error('Failed 144', e); }

// Restore style and main
fs.copyFileSync('backup_style_149.css', 'css/style.css');
fs.copyFileSync('backup_main_152.js', 'js/main.js');

console.log('Restoration complete!');
