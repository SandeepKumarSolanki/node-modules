//Readable Streams
// -> Reading from a file
// -> HTTP responses on the client
// -> HTTP requests on the server
// -> process.stdin

const fs = require('fs')

//Create a readable stream from a file
const readableStream = fs.createReadStream('myfile.txt', {
    encoding: 'utf8',
    highWaterMark: 64 * 1024
})

//Events for readable streams
readableStream.on('data', (chunk) => {
    console.log(`Received ${chunk.length} bytes of data.`)
    console.log(chunk);
})

readableStream.on('end', () => {
    console.log('No more data to read.')
})

readableStream.on('error', (err) => {
    console.log('Error reading from stream:', err)
})