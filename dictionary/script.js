let defination = document.querySelector(".defination");
let button = document.querySelector("#speak-button");
let textArea = document.querySelector("#text-input");
let url = "https://api.dictionaryapi.dev/api/v2/entries/en/";

button.addEventListener("click", ()=>{
    let input = textArea.value;
    if(input){
        let audio = new SpeechSynthesisUtterance(input);
        audio.lang = 'en-US';
        audio.volume = 1;
        audio.rate = 1;
        audio.pitch = 1;
        window.speechSynthesis.speak(audio);
        dictionary(input);
    }
    else{
        alert("please write something...");
    }
});

function getDefination(src){
    defination.innerText = src[0].meanings[0].definitions[0].definition;
}

async function dictionary(word) {
    let res = await fetch(url+word);
    let data = await res.json();
    console.log(data);
    console.log(data[0].word);
    console.log(data[0].meanings[0].definitions[0].definition);
    console.log(data[0].phonetics[0].audio);
    getDefination(data);
}