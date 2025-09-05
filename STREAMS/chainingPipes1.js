// -> Chaining Pipes
// You can chain multiple streams together using pipe().

const fs = require('fs')
const zlib = require('zlib')

//Create a pipeline to read a file, compress it, and write a new file
fs.createReadStream('./source.txt')
    .pipe(zlib.createGzip()) //Compress the data
    .pipe(fs.createWriteStream('./destination.txt.gz'))
    .on('finish', () => {
        console.log('File compressed successfully!')
    })