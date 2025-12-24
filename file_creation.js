// File Creation In Node Js Mini Project 
import readline from "readline";
import fs from "fs";

const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout,
})
const filecreation=()=>{
    rl.question("Enter Your File Name:" ,(filename)=>{
        rl.question("Enter the Content Of Yourr File:",(content)=>{
fs.writeFile(`${filename}.txt`,content,(err)=>{
    if(err){
console.error(err);
    }else{
        console.log(`File ${filename}.txt created successfully:`);
    }
    rl.close();
})
        })
    })
}
filecreation();
