// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/contract.md.
const USAGE = [
  'Cách dùng:',
  '  node src/app.js books                           danh sách sách và số bản còn',
  '  node src/app.js borrow <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js return <mã phiếu>               trả sách',
  '  node src/app.js overdue                         phiếu quá hạn chưa trả',
];

const { readData } = require('./store');

// Mã gõ vào: bỏ khoảng trắng hai đầu, viết hoa (' s03 ' -> 'S03').
function cleanCode(s) {
  return String(s).trim().toUpperCase();
}

// Số bản còn của một sách = copies trừ số phiếu chưa trả của sách đó.
function availableCopies(book, loans) {
  return book.copies - loans.filter(loan => loan.book === book.code && loan.return_date === null).length;
}

// books: mỗi sách một dòng theo thứ tự trong books.json.
function books() {
  const loans = readData('loans');
  const lines = readData('books').map(book =>
    `${book.code} | ${book.name} | ${book.author} | còn ${availableCopies(book, loans)}/${book.copies}`);
  return { code: 0, lines };
}

// Chạy một lệnh. params: mảng chữ sau "node src/app.js", ví dụ ['borrow', 'S03', 'BD05'].
// Trả { code: mã thoát, lines: các dòng in ra màn hình (console.log), errors: các dòng báo lỗi (console.error) }.
// Không gõ lệnh hoặc lệnh không có: trả cách dùng, mã thoát 1.
function run(params) {
  const [command] = params;
  if (command === 'books') return books();
  return { code: 1, errors: USAGE };
}

if (require.main === module) {
  const result = run(process.argv.slice(2));
  if (result.lines) console.log(result.lines.join('\n'));
  if (result.errors) console.error(result.errors.join('\n'));
  process.exitCode = result.code;
}

module.exports = { run, USAGE, cleanCode, availableCopies };
