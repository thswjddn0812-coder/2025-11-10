const fs = require("fs");
const prompt = require("prompt-sync")();
const today = new Date();
let locale = today.toLocaleString();
locale = locale.replace(/:/g, "-").replace(/ /g, "_").replace(/\//g, "-");
const text = prompt("오늘의 일기를 쓰세요: ");
fs.writeFileSync(`diary_${locale}.txt`, text, "utf-8");

console.log("일기가 저장되었습니다!");
