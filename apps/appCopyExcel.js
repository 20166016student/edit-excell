const path = require('path');
const fs = require('fs');
const copyFile = require('../function/copyFile');
const renameAndWriteCell = require('../function/renameAndWriteCell');
const readJsonData = require('../function/readJsonData');
const csvToJson = require('../function/csvToJson');

// Đường dẫn thư mục mẫu và đích
const templatesDir = path.join(__dirname, '../templates');
const targetDir = path.join(__dirname, '../target');
const dataPath = path.join(__dirname, '../data/data.json');
const csvPath = path.join(__dirname, '../data/informationTable.csv');

async function runApp() {
  // Chuyển đổi CSV sang JSON
  await csvToJson(csvPath, dataPath);

  const dataArr = readJsonData(dataPath);
  const templateFiles = fs.readdirSync(templatesDir).filter(f => f.endsWith('.xlsx'));
  if (templateFiles.length === 0) {
    console.log('Không có file Excel mẫu trong thư mục templates.');
    return;
  }
  const templateFile = path.join(templatesDir, templateFiles[0]);
  for (const data of dataArr) {
    const targetFile = copyFile(templateFile, targetDir, data);
    await renameAndWriteCell(targetFile, targetFile, data);
    console.log(`Đã tạo file: ${targetFile}`);
  }
}

module.exports = runApp;
