const { readFileSync, writeFileSync } = require('fs');
console.log("Dosya okunuyor...")
const startTime = new Date().getTime()
writeFileSync("./content/second.txt", "Merhaba")
writeFileSync("./content/first.txt", "Ne haber")

const second = readFileSync("./content/second.txt", "utf-8")
const first = readFileSync("./content/first.txt", "utf-8")

console.log(second)
console.log(first)

writeFileSync("./content/result_sync.txt", `Yeni dosya oluşturuldu :${first}, ${second} `, {flag:"a"} )

console.log("Dosya okundu...");
const endTime = new Date().getTime()
console.log("Toplam süre: ", (endTime - startTime) / 1000 + " ms");
console.log("Diğerine geçiliyor")

