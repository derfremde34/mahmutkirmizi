const { readFile, writeFile } = require('fs');

console.log("Dosya okunmaya basladı")
const startTime = new Date().getTime();
readFile("./content/first.txt","utf-8",  (err, result) => {

    if(err) {
        console.log(err)
        return; 
    }
    const first = result;
    readFile("./content/second.txt","utf-8", (err, result) => {
        
        if(err) {
            console.log(err);
            return;
        }
    const second = result;
    writeFile("./content/result.txt", `${first} ${second}`,  
        (err, result) => {
            if(err) {
                console.log(err);
                return;
            }
        console.log("Görev tamamlandı.")    
        }    
    )
})
});

console.log("Dosya okundu");

const endTime = new Date().getTime();
console.log("Toplam süre: ", (endTime - startTime) / 1000 + " ms");