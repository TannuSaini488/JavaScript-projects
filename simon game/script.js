let gameSeq = [];
let userSeq = [];

let h2 = document.querySelector("h2");

let started = false;
let level = 0;

let btns = ["red", "yellow", "green", "purple"];

document.addEventListener("keypress", function(){
    if(started == false){
        started = true;
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("greenFlash");
    setTimeout(function() {
        btn.classList.remove("greenFlash");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${ level}`;
    let randomInx = Math.floor(Math.random()*4);
    let randomCol = btns[randomInx];
    let randomBtn = document.querySelector(`.${randomCol}`);
    gameSeq.push(randomCol);
    console.log(gameSeq);
    gameFlash(randomBtn);
}

function checkAns(idx){
    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }
    else{
        h2.innerHTML = `game over! your score was <b>${level}</b> <br>press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "#fff";
        },150)
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    level = 0;
    userSeq = [];
    gameSeq = [];
    started = false;
}