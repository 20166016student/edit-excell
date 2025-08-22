const fs = require('fs');
const path = require('path');

// Copy file from source to target
function copyFile(sourcePath, targetPath) {
  fs.copyFileSync(sourcePath, targetPath);
}

module.exports = copyFile;
