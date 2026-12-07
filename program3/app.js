const fs=require("fs");
//write data to the file
fs.writeFileSync('student.txt','welcome to the world of Node.js');
console.log("File written successfully");

//read data from the file
let data=fs.readFileSync('student.txt','utf8');
console.log(data);

//append data to the file
fs.appendFileSync('student.txt','\nThis is the second line');
console.log("Data appended successfully");

data=fs.readFileSync('student.txt','utf8');
console.log(data);

//rename the file
fs.renameSync('student.txt','student1.txt');
console.log("File renamed successfully");

//check if the file exists
if(fs.existsSync('student1.txt')){
    console.log("File exists");
}else{
    console.log("File does not exist");
}

//delete the file
fs.unlinkSync('student1.txt');
console.log("File deleted successfully");