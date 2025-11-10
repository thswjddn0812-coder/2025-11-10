const prompt = require("prompt-sync")();
const today = new Date();
const completion = new Date("2026-01-27");
const diff = completion.getTime() - today.getTime();
const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
console.log(`👨‍🎓수료식까지 ${diffDays}일 남았습니다.`);
prompt("프로그램을 종료하고 싶으면 아무 키나 누르세요:");
