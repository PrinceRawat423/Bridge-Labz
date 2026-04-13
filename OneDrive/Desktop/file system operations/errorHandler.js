const fs = require('fs');

fs.readFile('notexist.txt', 'utf8', (err, data) => {
    if (err) {
        if (err.code === 'ENOENT') {
            console.log('File not found');
        } else {
            console.log('Error:', err.message);
        }
        return;
    }
    console.log(data);
});