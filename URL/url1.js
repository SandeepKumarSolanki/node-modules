const url = require('url')

let adr = 'http://localhost:8080/default.htm?year=2025&month=september';

let q = url.parse(adr, true);

console.log(q.host);
console.log(q.pathname);
console.log(q.search);

let qdata = q.query;
console.log(qdata.month)