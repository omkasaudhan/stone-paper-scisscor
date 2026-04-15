let user = document.querySelector("#uscore");
let comp = document.querySelector("#cscore");
let choices =document.querySelectorAll(".choice");
let msg=document.querySelector(".winner");
let userScore=0;
let compScore=0;

const gencompchoice = ()=>{
    let option = ["stone","paper","scissor"];
    const ran=Math.floor(Math.random()*3);
    return option[ran];
}

const drawGame = () =>{
    console.log("Game is Drawn");
    msg.innerText="Game was Drawn! Play Again.";
    msg.style.backgroundColor = "#356";
}

choices.forEach((choice) =>{
    choice.addEventListener("click", ()=>{
        const userchoice=choice.getAttribute("id");
        console.log("User choice",userchoice);
        const compchoice=gencompchoice();
        console.log("Comp choice",compchoice);

        if(userchoice===compchoice){
            drawGame();
        }else{
            let userwin=true;
            if(userchoice === "stone"){
                userwin = compchoice === "paper" ? false : true;
            }else if(userchoice === "paper"){
                userwin = compchoice === "scissor" ? false : true;
            }else{
                userwin = compchoice === "stone" ? false : true;
            }
    winGame(userwin,userchoice,compchoice);        
        }
    });
});

const winGame = (userwin, userchoice, compchoice) =>{
   if(userwin){
        // console.log("user Wins!");
        userScore++;
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
        user.innerText=userScore;
   } else {
        // console.log("Computer Wins!");
        compScore++;
        msg.innerText=`You lose! ${compchoice} beats Your ${userchoice}`;
        msg.style.backgroundColor = "red";
        comp.innerText=compScore;
   }
}
