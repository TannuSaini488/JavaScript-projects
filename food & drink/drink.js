let input = document.querySelector("input");
let button = document.querySelector("button");
let cards_container = document.querySelector(".recepie_instruction");

let url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=";

function getData(url){
    let cards = document.createElement("div");
    cards.classList.add("card");
    cards_container.appendChild(cards);

    let img = document.createElement("img");
    cards.appendChild(img);
    img.src = url.strDrinkThumb;

    let p = document.createElement("p");
    cards.appendChild(p);

    let inst = document.createElement("h5");
    cards.appendChild(inst);
    inst.innerText = url.strDrink;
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
    drinks(url);
});

async function drinks() {
    let res = await fetch(url);
    let data = await res.json();
    console.log(data);
    console.log(data.drinks[0]);
    for(let i = 0; i < data.drinks.length; i++){
        console.log(data.drinks[i].strMeal);
        getData(data.drinks[i]);
    }
}
