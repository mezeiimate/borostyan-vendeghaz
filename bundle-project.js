const fs = require('fs');
const path = require('path');

const outputFile = path.join(__dirname, 'projekt_forras_kontextus.txt');
let combinedText = '# Borostyán Vendégház - Jelenlegi Forráskód\n\n';

const allowedExtensions = ['.js', '.jsx', '.json', '.css', '.html', '.sql'];
const ignoredNames = ['node_modules', '.git', 'dist', 'package-lock.json', '.env', 'bundle-project.js'];

function walkAndBundle(currentDir) {
  const items = fs.readdirSync(currentDir);

  for (const item of items) {
    const fullPath = path.join(currentDir, item);
    const stat = fs.statSync(fullPath);

    if (ignoredNames.includes(item)) continue;

    if (stat.isDirectory()) {
      walkAndBundle(fullPath);
    } else if (stat.isFile()) {
      const ext = path.extname(item);
      if (allowedExtensions.includes(ext)) {
        const relativePath = path.relative(__dirname, fullPath);
        const content = fs.readFileSync(fullPath, 'utf8');
        
        combinedText += `\n## Fájl: ${relativePath}\n`;
        combinedText += `\`\`\`${ext.replace('.', '')}\n`;
        combinedText += content;
        combinedText += '\n\`\`\`\n\n---\n';
      }
    }
  }
}

try {
  walkAndBundle(__dirname);
  fs.writeFileSync(outputFile, combinedText, 'utf8');
  console.log(`\n✅ Sikeresen legenerálva: ${outputFile}`);
  console.log('Ezt az egyetlen fájlt egyszerűen dobd be ide a chatek közé.');
} catch (err) {
  console.error('Hiba történt a generálás során:', err);
}