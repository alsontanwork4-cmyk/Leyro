const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(path.join(dir, file)).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist' && file !== 'build' && !file.startsWith('.')) {
        filelist = walkSync(path.join(dir, file), filelist);
      }
    }
    else {
      filelist.push(path.join(dir, file));
    }
  });
  return filelist;
};

const extensions = ['.go', '.mod', '.sum', '.yaml', '.yml', '.md', '.Makefile', 'Makefile', '.sh', 'Dockerfile'];
const rootFiles = ['README.md', 'README_CN.md', 'README_JA.md', 'Makefile', 'Dockerfile', 'Dockerfile.goreleaser', '.goreleaser.yaml', '.goreleaser.simple.yaml'];

let allFiles = walkSync(path.join(__dirname, 'backend'));
allFiles = allFiles.concat(walkSync(path.join(__dirname, 'docs')));
allFiles = allFiles.concat(walkSync(path.join(__dirname, 'deploy')));

for (const file of rootFiles) {
  allFiles.push(path.join(__dirname, file));
}

for (const file of allFiles) {
  let shouldProcess = extensions.some(ext => file.endsWith(ext)) || file.indexOf('.') === -1;
  if (!shouldProcess) continue;

  if (fs.existsSync(file)) {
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
