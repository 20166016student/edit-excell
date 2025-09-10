const ExcelJS = require('exceljs');

// Đổi tên file và ghi giá trị vào ô đầu tiên
async function renameAndWriteCell(filePath, newFilePath, data) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.worksheets[0];

  worksheet.getCell('G4').value = data.lineName;
  worksheet.getCell('F8').value = data.lineName;
  worksheet.getCell('S4').value = data.orderNumber;
  worksheet.getCell('AA4').value = data.voltage;
  worksheet.getCell('L8').value = data.voltage;
  worksheet.getCell('F6').value = data.lineCode;
  worksheet.getCell('L6').value = data.wireTurns;
  worksheet.getCell('W8').value = (data.wireTurns * 2 / 3) * 4;

  await workbook.xlsx.writeFile(newFilePath);
}

module.exports = renameAndWriteCell;
