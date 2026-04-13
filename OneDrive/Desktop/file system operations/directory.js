const fs = require('fs');

// Create folder
fs.mkdir('testDir', (err) => {
    if (err) console.log(err);
    else console.log('Directory created');
});

// Read folder
fs.readdir('.', (err, files) => {
    if (err) throw err;
    console.log('Files:', files);
});