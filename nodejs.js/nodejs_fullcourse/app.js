const http = require("http");


const server = http.createServer((req, res) => {
    
    if(req.url === "/") {
        res.end("Ana sayfaya hoşgeldiniz", "utf8");
    }
    if(req.ur === "/about/"){
        res.end("Burada sayfa ile ilgili bilgiler var", "utf8");
    }
    res.end(
        `<h1>Bir sorun var</h1>
        <p>Aranılan sayfa bulunamadı</p>
        <a href="/">Ana sayfaya dön</a>`
        
    )
});


server.listen(5030)