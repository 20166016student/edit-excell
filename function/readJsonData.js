const fs = require('fs');

// Đọc dữ liệu từ file JSON
function readJsonData(jsonPath) {
  const raw = fs.readFileSync(jsonPath);
  const data = JSON.parse(raw);
  return data.map(item => ({
    lineName: item.lineName,
    orderNumber: item.orderNumber,
    voltage: item.voltage,
    lineCode: item.lineCode,
    wireTurns: item.wireTurns
  }));
}

module.exports = readJsonData;
