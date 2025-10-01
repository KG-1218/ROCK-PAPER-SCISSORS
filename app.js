// accessing all elements
let userscore=0;
let compscore=0;

//access all images' divs
const images=document.querySelectorAll(".image");
//ACCESS MESSAGE PARA
let message=document.querySelector("#msg");
//ACCESS SCORES
let userscorepara=document.querySelector("#user");
let compscorepara=document.querySelector("#comp");
//computer choice
const gencompchoice=()=>{
    const options=["rock","paper","scissors"];
    //class or pre defined function that generate random value between 0 and 1
   // Math.random();

   //we will generate a random number in range of indices of options and
   //that index will be the random choice of computer
   const index=Math.floor(Math.random()*3);//random index
    return options[index];
}
//DRAW GAME
const draw=()=>{
    message.innerText="IT'S A DRAW.PLAY AGAIN!";
    message.style.backgroundColor="aquamarine";
}
//winner showing
const showWinner=(userwins,userchoice,comp)=>{
    if(userwins){
        //update score of user
        userscore++;
        userscorepara.innerText=userscore;
        console.log("user");
        message.innerHTML = `YOU WIN! YOUR <span class="user-choice">${userchoice.toUpperCase()}</span> BEATS COMP <span class="comp-choice">${comp.toUpperCase()}</span>`;
        message.style.backgroundColor="green";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        console.log("comp");
        message.innerHTML= `YOU LOSE! COMP <span class="comp-choice">${comp.toUpperCase()}</span> BEATS YOUR <span class="user-choice">${userchoice.toUpperCase()}</span>`;
        message.style.backgroundColor="red";
    }
};
//game playing = random selection of computer move and compare with user
//move and update score

const playgame =(userchoice)=> {
    console.log("user choice=",userchoice);
    //generate computer choice=> modular
    const comp=gencompchoice();
    console.log("comp choice=",comp);
    //if both are same=>draw
    if(comp===userchoice){
        draw();
    }
    else{
    //userwins
        let userwins=true;
        if(userchoice==="rock"){
            if(comp==="paper"){
                userwins=false;
            }
        }
        else if(userchoice==="scissors"){
            if(comp==="rock"){
                userwins=false;
            }
        }
        else{
            if(comp==="scissors"){
                userwins=false;
            }
        }
        //winner showing in the message
        showWinner(userwins,userchoice,comp);
    }
};
let gameactive =false;
//event for selecting any one option by user
images.forEach(image => {
    image.addEventListener("click", ()=>{
        if(!gameactive) return;
        const userchoice=image.getAttribute("id");//rock paper scissors
        playgame(userchoice);
    })
});

document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("instructions").style.display = "none";
    gameactive = true;
});

document.getElementById("restartBtn").addEventListener("click", () => {
    // reset scores
    userscore = 0;
    compscore = 0;
    userscorepara.innerText = userscore;
    compscorepara.innerText = compscore;

    // reset message
    message.innerText = "Play Your Move";
    message.style.backgroundColor = "aquamarine";
});


