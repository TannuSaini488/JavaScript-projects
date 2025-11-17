const outerBall = document.querySelector(".outer");
const magicBall = document.querySelector(".inner");
const response = document.querySelector("h3");

const options = [
    'It is cetain',
    'It is decidedly so',
    'Without a doubt',
    'Yes definitely',
    'You may rely on it',
    'As I see it, yes',
    'Most likely',
    'Outlook good',
    'Yes',
    'Signs point to yes',
    'Reply hazy, try again',
    'Ask again later',
    'Better not tell you now',
    'Cannot predict now',
    'Concentrate and ask again',
    "Don't count on it",
    'My reply is no',
    'My sources say no',
    'Outlook not so good',
    'Very doubtful'   
]

magicBall.addEventListener(("click"), ()=> {
    let index = Math.floor(Math.random() * 20);
    let message = options[index];
    outerBall.className = 'outer animate';    
    setTimeout(() => {
        response.textContent = message;
        response.style.fontSize = '1.1rem';
        outerBall.className = 'outer';
    }, 3000);
})