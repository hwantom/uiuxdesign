import fs from 'fs';
import path from 'path';

const srcDir = './src';
const result = {};

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      
      const regex = /language\s*===\s*['"]ko['"]\s*\?\s*(['"])(.*?)\1\s*:\s*(['"])(.*?)\3/gs;
      
      let match;
      while ((match = regex.exec(content)) !== null) {
        const koText = match[2].trim();
        const enText = match[4].trim();
        if (koText) {
          result[koText] = enText;
        }
      }
    }
  }
}

scanDir(srcDir);
fs.writeFileSync('extracted_texts.json', JSON.stringify(result, null, 2), 'utf8');
console.log('Extracted ' + Object.keys(result).length + ' pairs.');
