let signup = document.querySelector("#signup");
let login = document.querySelector("#login");

let signupButton = document.querySelector(".signUp");
let loginButton = document.querySelector(".login");

signupButton.addEventListener("click",()=>{
    signup.style.display = "flex";
    login.style.display = "none";
});
loginButton.addEventListener("click", ()=>{
    login.style.display = "flex";
    signup.style.display = "none";
});

loginButton.addEventListener("dblclick", ()=>{
    login.style.display = "none";
    signup.style.display = "none";
});

signupButton.addEventListener("dblclick", ()=>{
    login.style.display = "none";
    signup.style.display = "none";
})