const fs = require('fs');

fs.writeFile('sample.txt', 'Hello from Node.js!', (err) => {
    if (err) throw err;
    console.log('File written successfully');
});