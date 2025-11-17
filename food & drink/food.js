let input = document.querySelector("input");
let button = document.querySelector("button");
let cards_container = document.querySelector(".recepie_instruction");

let url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function getData(url){
    let cards = document.createElement("div");
    cards.classList.add("card");
    cards_container.appendChild(cards);

    let img = document.createElement("img");
    cards.appendChild(img);
    img.src = url.strMealThumb;

    let p = document.createElement("p");
    cards.appendChild(p);

    let inst = document.createElement("h5");
    cards.appendChild(inst);
    inst.innerText = url.strMeal;
    console.log(cards);

    img.addEventListener("click", ()=>{
        img.style.display = "none";
        cards_container.innerText = url.strInstructions;
    });
}

button.addEventListener("click", ()=>{
    if(input.value == ""){
        alert("write something...");
    }
    url = `${url}${input.value}`;
    food(url);
});

async function food(url) {
    let res = await fetch(url);
    let data = await res.json();
    console.log(data);
    console.log(data.meals.length);
    for(let i = 0; i < data.meals.length; i++){
        console.log(data.meals[i].strMeal);
        getData(data.meals[i]);
    }
}