let setupContainer = document.querySelector(".setup");
let punchLineContatiner = document.querySelector(".punchLine");
let heading = document.querySelector("h1");

let setup = document.querySelector(".setup h4");
let punchLine = document.querySelector(".punchLine h4");
let button = document.querySelector(".btn");

let url = "https://v2.jokeapi.dev/joke/Any?safe-mode";

function OneOrTwoType(data){
    if(data.type == 'single'){
        setupContainer.style.display = "none";
        punchLineContatiner.style.display = "none";

        let jokeContainer = document.createElement("div");
        jokeContainer.classList.add("joke-container");
        heading.after(jokeContainer);

        let h3 = document.createElement("h3");
        jokeContainer.appendChild(h3);
        h3.innerHTML = `joke: &nbsp; &nbsp`;

        let joke = document.createElement("h4");
        joke.classList.add("joke");
        h3.after(joke);

        joke.innerText = data.joke;
    }
    else if(data.type == 'twopart'){
        setup.innerText = data.setup;
        punchLine.innerText = data.delivery;
    }
}

button.addEventListener("click", ()=>{
    getJokes();
})

async function getJokes(){
    let res = await fetch(url);
    let data = await res.json();
    console.log(data);

    OneOrTwoType(data);
}
getJokes();