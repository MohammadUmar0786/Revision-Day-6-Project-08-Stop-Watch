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
            let sec = (time%60);
            let min = Math.floor(time/60)%60;
            let hr = Math.floor(time/3600);

            h2.innerText = `${hr.toString().padStart(2,'0')}:${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`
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