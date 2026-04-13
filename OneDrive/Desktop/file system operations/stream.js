const fs = require('fs');

const readStream = fs.createReadStream('sample.txt', 'utf8');
const writeStream = fs.createWriteStream('output.txt');

readStream.pipe(writeStream);

readStream.on('data', (chunk) => {
    console.log('Chunk:', chunk);
});