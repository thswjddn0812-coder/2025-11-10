const ExcelJS = require("exceljs");
const readExcel = async () => {
  const Workbook = new ExcelJS.Workbook();
  await Workbook.xlsx.readFile("data.xlsx");
};

const express = require("express");
const app = express();
const fs = require("fs");
const text = fs.readFileSync("bake.txt", "utf-8");
console.log(arr);
app.get("/bake", (req, res) => {
  res.json(bakeList);
});
app.listen(3000, () => {
  console.log("실행!");
});
