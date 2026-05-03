const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(path.join(dir, file)).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        filelist = walkSync(path.join(dir, file), filelist);
      }
    }
    else {
      filelist.push(path.join(dir, file));
    }
  });
  return filelist;
};

const extensions = ['.vue', '.ts', '.js', '.json', '.html', '.md', '.css'];

const allFiles = walkSync(path.join(__dirname, 'frontend'));

for (const file of allFiles) {
  if (extensions.some(ext => file.endsWith(ext))) {
    const originalContent = fs.readFileSync(file, 'utf8');
    let content = originalContent;
    content = content.replace(/Sub2API/g, 'Leryo');
    content = content.replace(/sub2api/g, 'leryo');
    content = content.replace(/SUB2API/g, 'LERYO');
    
    if (content !== originalContent) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    }
  }
}
