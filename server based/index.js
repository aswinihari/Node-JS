import http from "http";
import fs from 'fs'
// request handler function
let server = http.createServer((req,res)=>{
    console.log(req.url);
    console.log(req.method);

    if (req.url === "/"){
    let html = fs.readFileSync("./index.html");
        res.writeHead(200,"ok",{"content-type":"text/html" });
        res.end(html.toString());
    }
    else if(req.url === "/about") {
    let html = fs.readFileSync("./about.html");
        res.writeHead(200,"ok",{"content-type":"text/html" });
        res.end(html.toString());
    }
    else if(req.url === "/style") {
    let css = fs.readFileSync("./style.css");
        res.writeHead(200,"ok",{"content-type":"text/css" });
        res.end(css);
    }
    else if(req.url === "/image") {
    let image = fs.readFileSync("./image.jpg");
        res.writeHead(200,"ok",{"content-type":"image/jpg" });
        res.end(image);
    }
    else if(req.url === "/contact") {
    let html = fs.readFileSync("./contact.html");
        res.writeHead(200,"ok",{"content-type":"text/html" });
        res.end(html.toString());
    }
    else{
        res.writeHead(404,"not found",{"content-type":"text/plain" });
        res.end("page not found");

    }
});


server.listen(5000,()=>{
    console.log("Server is on port");
});