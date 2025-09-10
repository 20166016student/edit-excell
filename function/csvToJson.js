const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

// Chuyển đổi dữ liệu từ CSV sang JSON
function csvToJson(csvFilePath, jsonFilePath = path.join(__dirname, '../data/data.json')) {
  const results = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvFilePath)
      .pipe(csv())
      .on('data', (row) => {
        const transformedRow = {
          orderNumber: row['A1'],
          lineName: row['A2'],
          lineCode: row['A3'],
          voltage: parseFloat(row['A4']),
          wireTurns: parseInt(row['A5'], 10),
        };
        results.push(transformedRow);
      })
      .on('end', () => {
        fs.writeFileSync(jsonFilePath, JSON.stringify(results, null, 2));
        resolve();
      })
      .on('error', (error) => reject(error));
  });
}

module.exports = csvToJson;
