const {URL} = require('url')

//Using the WHATWG URL API
const myURL = new URL('https://example.org:8080/p/a/t/h?query=string#hash');

console.log(myURL.hostname);
console.log(myURL.pathname);
console.log(myURL.searchParams.get('query'))

//Using the legacy API
const parsedUrl = require('url').parse('https://example.org:8080/p/a/t/h?query=string#hash');
console.log(parsedUrl.host);
console.log(parsedUrl.query);