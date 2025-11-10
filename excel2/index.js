const exceljs = require("exceljs");
const express = require("express");
const app = express();

let students = [];

const makeExcel = async () => {
  const workbook = new exceljs.Workbook();
  const peperoWorkBook = workbook.addWorksheet("진학 시트");
  peperoWorkBook.columns = [
    { header: "이름", key: "name" },
    { header: "1지망", key: "major" },
    { header: "2지망", key: "minor" },
  ];
  peperoWorkBook.addRow({
    name: "손정우",
    major: "실용음악학과",
    minor: "사회복지학과",
  });
  peperoWorkBook.addRow({ name: "이영철", major: "경영학과", minor: "신학과" });
  peperoWorkBook.addRow({
    name: "신여진",
    major: "국어국문학과",
    minor: "심리학과",
  });

  await workbook.xlsx.writeFile("student.xlsx");
  console.log("엑셀 저장 완료!");

  const readWorkbook = new exceljs.Workbook();
  await readWorkbook.xlsx.readFile("student.xlsx");
  const sheet = readWorkbook.getWorksheet("진학 시트");

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const [, name, major, minor] = row.values;
    students.push({ 이름: name, "1지망": major, "2지망": minor });
  });
};
makeExcel();
app.get("/student", (req, res) => {
  res.json(students);
});
app.listen(3000, () => {
  console.log("서버 실행!");
});
