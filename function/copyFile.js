const fs = require('fs');
const path = require('path');

// Copy file from source to target
function copyFile(sourcePath, targetDir, data) {
  const newFileName = `${data.lineName}No${data.orderNumber}_SB取付位置個別管理表.xlsx`;
  const newTargetPath = path.join(targetDir, newFileName);
  fs.copyFileSync(sourcePath, newTargetPath);
  return newTargetPath;
}

module.exports = copyFile;
