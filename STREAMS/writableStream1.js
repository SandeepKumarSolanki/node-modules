const fs = require('fs')

//Create a writable stream to a file
const writableStream = fs.createWriteStream('./output.txt');

//Write data to stream
writableStream.write('Hello , ');
writableStream.write('World! this is a new Era');
writableStream.write('\nWriting to a stream is easy!');

//End the stream
writableStream.end();

//Events for writable streams
writableStream.on('finish', () => {
    console.log('All data has been written to the file.')
})

writableStream.on('error', (err) => {
    console.log('Error writing to stream:', err)
})