let showName = ()=>
{
    let s1 = localStorage.getItem("naam")
    console.log(s1);
    let playerBox = document.getElementById("playerbox");
    playerBox.innerText = "Player: "+s1;

}
showName();
let a1 = [];
let current;
let index = 0;
let questionBox = document.getElementById("question");
let optionBox = document.getElementById("options");
let nxt = document.getElementById("next-btn");
let scoreTag = document.getElementById("score");

let loadArray = async ()=>
{
    a1 = await fetch("./quiz.json");
    a1 = await a1.json();

    showQuestion();
}

let showQuestion = ()=>
{
    console.log(a1);
    current = a1[index];

    questionBox.innerText = current.question;
    current.options.forEach(
        (str,i)=>
        {
            let b1 = document.createElement("button");
            b1.innerText = str;
            b1.classList.add("option-btn");
            b1.addEventListener("click",
                ()=>
                {
                    checkAnswer(i);
                }
            );
            optionBox.appendChild(b1);
        }
    )
}


loadArray();

let nextQuestion = ()=>
{
    index++;
    optionBox.innerHTML = "";
    if(index=== a1.length)
    {
        questionBox.innerText = "Quiz Completed";
        nxt.style.display = "None";
        return;
    }
    showQuestion();
}
let score = 0;
let checkAnswer = (i)=>
{
    if(i === current.correct)
    {  
        score++;
        scoreTag.innerText = "Score: "+score;
    }
    let buttonArray = document.querySelectorAll(".option-btn");
    buttonArray.forEach(
        (btn,i)=>
        {
            btn.disabled = true;
            if(i === current.correct)
            {
                btn.style.backgroundColor = "green";
                return;
            }
            btn.style.backgroundColor = "red";
        }
    )
}
