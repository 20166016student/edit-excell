const fs = require('fs');

// Đọc dữ liệu từ file JSON
function readJsonData(jsonPath) {
  const raw = fs.readFileSync(jsonPath);
  return JSON.parse(raw);
}

module.exports = readJsonData;
