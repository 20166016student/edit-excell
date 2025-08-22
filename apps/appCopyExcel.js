const path = require('path');
const fs = require('fs');
const copyFile = require('../function/copyFile');
const renameAndWriteCell = require('../function/renameAndWriteCell');
const readJsonData = require('../function/readJsonData');

// Đường dẫn thư mục mẫu và đích
const templatesDir = path.join(__dirname, '../templates');
const targetDir = path.join(__dirname, '../target');
const dataPath = path.join(__dirname, '../data/data.json');

async function runApp() {
  const dataArr = readJsonData(dataPath);
  const templateFiles = fs.readdirSync(templatesDir).filter(f => f.endsWith('.xlsx'));
  if (templateFiles.length === 0) {
    console.log('Không có file Excel mẫu trong thư mục templates.');
    return;
  }
  const templateFile = path.join(templatesDir, templateFiles[0]);
  for (let i = 0; i < dataArr.length; i++) {
    const newName = `A${dataArr[i]}.xlsx`;
    const targetFile = path.join(targetDir, newName);
    copyFile(templateFile, targetFile);
    await renameAndWriteCell(targetFile, targetFile, 'helo');
    console.log(`Đã tạo file: ${newName}`);
  }
}

module.exports = runApp;
