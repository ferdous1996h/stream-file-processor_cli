import fs from 'node:fs';
const line = 'ghost,haunted,spirit,shadow,dark,pale,whisper\n';

const ws = fs.createWriteStream('bigfile.txt');

for (let i = 0; i < 500000; i++) {
  ws.write(line);
}
ws.end();
