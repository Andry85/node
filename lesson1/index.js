
const {add} = require('./add.js');
require('./minus.js');
const fs = require('fs').promises;

const os = require('node:os');
const path = require('node:path');



const number = 10;

if (number > 10) {
    console.log("number is big");
} else {
    console.log("the number is no so big")
}

console.log(__dirname);
console.log(__filename);

console.log(add(5,6));


//console.log(os.cpus());

console.log(path.win32);

const filename = path.basename('/users/docs/file.txt');
console.log(filename);

// Get the directory name of the current module
console.log('Directory name:', __dirname);


// Building paths relative to the current module
const configPath = path.join(__dirname, 'config', 'app-config.json');
console.log('Config file path:', configPath);

const extension = path.extname('file.txt');
console.log(extension);

const fullPath = path.join('/users', 'docs', 'file.txt');
console.log(fullPath); // Output depends on OS

console.log(path.resolve('/users', 'docs', 'file.txt'));

const pathInfo = path.parse('/users/docs/file.txt');
console.log(pathInfo);

const pathString1 = path.format({
dir: '/users/docs',
base: 'file.txt'
});
console.log(pathString1);

// Read file asynchronously with callback
fs.readFile('myfile.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('File content:', data);
});

async function writeFileExample() {
  try {
    // Write text to a file
    await fs.writeFile('myfile.txt', 'Hello, World!', 'utf8');

    // Write JSON data
    const data = { name: 'John', age: 30, city: 'New York' };
    await fs.writeFile('data.json', JSON.stringify(data, null, 2), 'utf8');

    console.log('Files created successfully');
  } catch (err) {
    console.error('Error writing files:', err);
  }
}

writeFileExample();