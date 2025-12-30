const fs = require('fs')

fs.readFile('./data.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error....', err)
    return
  }

  console.log('File Data: ', data)
})
