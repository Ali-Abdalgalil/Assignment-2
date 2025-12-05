const path = require('path')
const myPath = 'D:\\Route (Back)\\Assignment 2\\main.js'
const fs = require('fs')
const EventEmitter = require('events')
const emitter = new EventEmitter()
const os = require('os')
// 1. Write a function that logs the current file path and directory. (0.5 Grade)
//• Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}

function x() {
    console.log(path.dirname(myPath));
    console.log(__filename);
}
x()

// 2. Write a function that takes a file path and returns its file name. (0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf"

function takePath() {
    console.log(path.basename(myPath));
}
takePath()

//3. Write a function that builds a path from an object (0.5 Grade)
//• Input Example: { dir: "/folder", name: "app", ext: ".js"}
//• Output Example: “/folder/app.js”

function y() {
    const formatedPath = {
        dir: "/folder",
        name: "app",
        ext: ".js"
    }
    console.log(path.format(formatedPath));
}
y()

//4. Write a function that returns the file extension from a given file path. (0.5 Grade)
//• Input Example: /docs/readme.md"
//• Output Example: “.md”

function ext() {
    console.log(path.extname(myPath));
}
ext()

//5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
//• Input Example: /home/app/main.js
//• Output Example: { Name: “main”, Ext: “.js” }

function parsePath(filePath) {
    const parsed = path.parse(filePath)
    return {
        Name: parsed.name,
        Ext: parsed.ext
    }
}
let result = parsePath(myPath)
console.log(result)

//6. Write a function that checks whether a given path is absolute. (0.5 Grade)
//• Input Example: /home/user/file.txt
//• Output Example: true

function abs() {
    console.log(path.isAbsolute(myPath));
}
abs()

//7. Write a function that joins multiple segments (0.5 Grade)
//• Input:"src","components", "App.js"
//• Output Example: src/components/App.js

function j() {
    const fullPath = path.join("src", "components", "App.js")
    console.log(fullPath);
}
j()

//8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
//• Input Example: ./index.js
//• Output Example: /home/user/project/src/index.js

function rePath(relativePath) {
    let z = path.resolve(relativePath)
    console.log(z);
}
rePath('./index.js')

//9. Write a function that joins two paths. (0.5 Grade)
//• Input Example: /folder1, folder2/file.txt
//• Output Example: /folder1/folder2/file.txt

function twoJoin() {
    console.log(path.join('\\folder1, folder2\\file.txt'));
}
twoJoin()

//10. Write a function that deletes a file asynchronously. (0.5 Grade)
//• Input Example: /path/to/file.txt
//• Output Example: The file.txt is deleted





//11. Write a function that creates a folder synchronously. (1 Grade)
//• Output Example: “Success”

function createFolder(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true })
        console.log("err")
    } else {
        console.log("Success")
    }
}
createFolder("./testFolder")

//12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
//• Output Example: Welcome event triggered!

emitter.on('start', (Hello) => {
    console.log(Hello);
})
emitter.emit('start', "Welcome event triggered!")

//13. Emit a custom "login" event with a username parameter. (0.5 Grade)
//• Input Example:"Ahmed"
//• Output Example: “User logged in: Ahmed”

emitter.on("login", (username) => {
    console.log(`${username} has logged in`)
})
emitter.emit("login", "Ahmed")

//14. Read a file synchronously and log its contents. (1 Grade)
//• Input Example:"./notes.txt"
//• Output Example: the file content => “This is a note.”

const filePath = './notes.txt';
const data = fs.readFileSync(filePath, 'utf8')
console.log(`file : ${data}`);
console.log();

//15. Write asynchronously to a file. (1 Grade)
//• Input: path:"./async.txt", content:"Async save"

const filepath = './async.txt';
const content = 'Async save';
fs.writeFile(filepath, content, (err) => {
    if (err) {
        console.error('Error writing file:')
    } else {
        console.log('File saved successfully')
    }
})

//16. Check if a directory exists. (0.5 Grade)
//• Input Example: "./notes.txt"
//• Output Example: true

function check(path) {
    console.log(fs.existsSync(path))
}
check('./notes.txt')

//17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
//• Output Example: {Platform: “win32”, Arch: “x64”}

function aa() {
    return { platform: os.platform(), Arch: os.arch() }
}
console.log(aa());
