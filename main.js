// question 1
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve('./big.txt')

// const readStream = fs.createReadStream(filePath)
// readStream.on('data',(chunk) =>{
//     console.log(chunk.toString());
    
// })

//question 2
// const path = require("node:path");
// const fs = require("node:fs");
// const readStream = fs.createReadStream("./source.txt");
// const writeStream = fs.createWriteStream("./dest.txt");

// readStream.on('data',(chunk) =>{
//     writeStream.write(chunk)
//     console.log("File copied using streams"); 
// })

//question 3 
// const {createGzip} = require("node:zlib")
// const path = require("node:path");
// const fs = require("node:fs");
// const filePath = path.resolve("./source.txt");
// const destPath = path.resolve("./dest.txt.gz");

// const readStream = fs.createReadStream(filePath,{emitClose:true,autoClose:true})
// const writeStream = fs.createWriteStream(destPath)
// const zip = createGzip()
// readStream.pipe(zip).pipe(writeStream)

// readStream.on('data',(chunk) =>{
//     writeStream.write(chunk)
//     console.log("File copied using streams"); 
// })






