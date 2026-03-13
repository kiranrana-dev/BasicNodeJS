// //BASIC ASYNC/AWAIT
// async function sayHello() {                   //Make juice
//     return "Hello from async"                //Mango juice
// }          //Name async Like sticker on machine says: ⚠️"This machine takes time"
//   //How async work : You just write async and JS automatically does rest behind the scenes
// //Like when you turn on AC: You don't manually blow cold air. It automatically cools the room.

// sayHello().then(result => console.log(result))
//..............................................................................

// // Fetch data from fake API (use jsonplaceholder.typicode.com)

// const fetch = require('node-fetch') // Import the node-fetch package so you can use fetch in Node.js.
// async function getData() {      //async means "this function will do some waiting."
//     try {
//       let response = await fetch('https://jsonplaceholder.typicode.com/users')
//       let data =  await response.json()  //Data comes in raw format json unpacks, converts into proper JS format.

//       console.log(data)
//     }
//       catch(err) {
//         console.log("Erroe: " + err)
//       }
// }
//      getData()
//....................................................................................

// // Simple HTTP server + return JSON response 
// const http = require('http')
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'content-type': 'application/json' })
//   let data = { message: "Hello fron Server" }
//   res.end(JSON.stringify(data))

// })
// server.listen(3000, () => {
//   console.log("Server running on port 3000")
// })
//................................................................................

// //Read/write a file using fs module
             //Write part
// const fs = require('fs')
// fs.writeFile('note.txt', "Hello from Node.js!", (err) => {
//           if(err) {
//             console.log("Error:" + err)
//           }
//           else {
//             console.log("File written successfully!")
//           }
// })
//               //Read part
const fs = require('fs')
fs.readFile('note.txt', 'utf8', (err, data) => {
  if (err) {
    console.log("Error:" + err)
  }
  else {
    console.log("File content:" + data)
  }
})
//......................................................................

//






