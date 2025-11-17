let facts = document.querySelector(".facts");
let button = document.querySelector(".btn");

let url = "https://catfact.ninja/fact";

async function getFacts() {
    try{
        let res = await fetch(url);
        let data = await res.json();
        let fact = data.fact;
        facts.innerText = fact;
    }
    catch(e){
        console.log("error --", e);
    }
}

button.addEventListener("click", getFacts);