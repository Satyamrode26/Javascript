let wincombin=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset");
let turnX=true;
boxes.forEach((box)=>{
 box.addEventListener("click",()=>{
    if(turnX){
        box.innerText="X";
        turnX=false;
        

    }
    else{
         box.innerText="O";
        turnX=true;
   
    }
    box.disabled=true;
    checkWinner();

 })
});
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true
    }
}
const winmsg=(x)=>{
    document.querySelector("#msg").innerText=`Congrats! ${x} is the winner`
}
const checkWinner=()=>{
    for(let com of wincombin){
      let pos1=boxes[com[0]].innerText;
      let pos2=boxes[com[1]].innerText;
      let pos3=boxes[com[2]].innerText;
      if(pos1!=""&&pos2!=""&&pos3!="" && pos1===pos2 && pos2===pos3){
        
        disableboxes();
        winmsg(pos1);

    }}

    let reset=()=>{
        for(let box of boxes){
            box.innerText="";
            box.disabled=false;
          document.querySelector("#msg").innerText="";
        }}
        
    let resetbtn=document.querySelector("#reset");
    resetbtn.addEventListener("click",reset
    )
    let newGame=document.querySelector(".new_game");
    newGame.addEventListener("click",reset)
}