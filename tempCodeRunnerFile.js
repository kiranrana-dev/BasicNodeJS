const fs = require('fs')
fs.readFile('note.txt', 'utf8', (err, data) => {
  if (err) {
    console.log("Error:" + err)
  }
  else {
    console.log("File content:" + data)
  }
})