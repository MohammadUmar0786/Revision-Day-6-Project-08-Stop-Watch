<!-- Yhe h basic fresher wise: Stop Watch working properly -->

const h2 = document.querySelector('h2');
let time = 0;
let isrunning = false;
let interval = null;

const container = document.getElementById('container');
container.addEventListener('click',(e)=>{

    if(e.target.innerText == "Start"){

        if(isrunning) return; // prevent multiple intervals

        isrunning = true;  
        
        interval =  setInterval(()=>{
            time+=1;
            h2.innerText = time
        },1000)
    } 
    else if(e.target.innerText == "Stop"){
        clearInterval(interval);
        isrunning = false;
        interval = null; // Ye clean state maintain karta hai 
    } 
    else if(e.target.innerText == "Reset"){
        clearInterval(interval);
        time = 0;
        h2.innerText = time
        isrunning = false;
        interval = null; // Ye clean state maintain karta hai
} 
})

<!-- Now, let make one important improvement to convert it in proper real looking stop watch with having hh:mm:ss format: -- >

< --🔥 Ye interview ready version: -->

=> Will use just 2 concepts:
1. To convert this time into seconds, minutes and hours which is just a number for now.
2. Use padStart() method and .toString() method to use this padStart method easily and make proper 00:00:00 format time stop watch.

<!-- Understand => .padStart(2,'0') -->
=> Firstly need to convert of time into string using toString() method bcoz "pad" is string's property.
=>  string.padStart(targetLength, padCharacter)
=> Here 2 is targetlength, '0' is padCharacter.
=> Ab yha:- Agar string ki length targetLength se chhoti hai toh left side me padCharacter add karoJab tak length match na ho jaye.
=> So, yha apni string k length choti h jo k 1 and target length h 2, (1<2), that's why '0' add ho jaayega left m, otherwise kuch add nhi hoga.