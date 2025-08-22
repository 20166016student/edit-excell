const readline = require('readline');
const runApp = require('./apps/appCopyExcel');

async function main() {
  console.log('Chọn ứng dụng muốn chạy:');
  console.log('1. Copy và đổi tên file Excel theo data.json');
  // Có thể mở rộng thêm các app khác ở đây

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('Nhập số ứng dụng muốn chạy: ', async (answer) => {
    const choice = parseInt(answer);
    if (choice === 1) {
      await runApp();
    } else {
      console.log('Lựa chọn không hợp lệ.');
    }
    rl.close();
  });
}

main();
