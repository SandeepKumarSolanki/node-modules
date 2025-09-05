const buf = Buffer.from('Hello, Node.js!')

//Buffers can be converted to strings
console.log(buf.toString())

//Access individual bytes
console.log(buf[0])

//Buffers have fixed length
console.log(buf.length)