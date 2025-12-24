// Read Line Module 
import readline from "readline";
const rl= readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const todo=[];
const showMenu=()=>{
    console.log("\n 1: Add a task:");
    console.log("\n 2: View a task:");
    console.log("\n 3: Exit:");
    rl.question("Choose one Option:", handleInput);
}
const handleInput=(option)=>{
if(option==="1"){
    rl.question("Enter the task:",(task)=>{
todo.push(task);
console.log("Task Added:", task);
showMenu();
    });
}

else if(option==="2"){
   
console.log("Your To Do List:");
   todo.forEach((task, index)=>{
console.log(`${index+1}.${task}`);
showMenu();
   })
}

else if (option==="3"){
console.log("Program Ended:");
rl.close();
}else{
    console.log("Invalid Options: Please Try Again");
    showMenu();
}
}
showMenu();