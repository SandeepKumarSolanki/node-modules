const fs = require('fs')

//Synchrounus function
// fs.writeFileSync('./sample.txt' , 'How are you bro. ')
// fs.writeFileSync('./sample.txt', 'Add more content',{flag: "a"})

//Asynchronous function
// fs.writeFile('./sample.txt', 'How are you bro' , (err) => {
//     if(err) {
//         console.log(err)
//     } else {
//         console.log("File written")
//     }
// })

//Synchronous function

// const result = fs.readFileSync('./sample.txt' )
// console.log("File Data :- ",result)

//Asynchronous function
fs.readFile('./sample.txt', 'utf-8', (err, result) => {
    if(err) {
        console.log(err);
    } else {
        console.log("Contents are :- ", result);
    }
})