const ExcelJS = require('exceljs');

// Đổi tên file và ghi giá trị vào ô đầu tiên
async function renameAndWriteCell(filePath, newFilePath, cellValue) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.worksheets[0];
  worksheet.getCell('A1').value = cellValue;
  await workbook.xlsx.writeFile(newFilePath);
}

module.exports = renameAndWriteCell;
