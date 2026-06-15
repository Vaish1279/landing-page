const contentData = {

    student: {
        title: "🎓 Student Reality",
        text: "Students often focus on completing courses. Real growth starts when knowledge meets practical experience. AI can help you learn faster, but curiosity, consistency and experience still belong to humans."
    },

    interview: {
        title: "🤖 AI Interviews",
        text: "AI can evaluate answers quickly. But can it truly understand nervousness, confidence, determination or curiosity? Human potential is more than just data."
    },

    human: {
        title: "🧠 Human Strengths",
        text: "Creativity, empathy, imagination, critical thinking and life experiences make humans unique. These qualities give purpose to technology."
    },

    ai: {
        title: "⚡ AI Strengths",
        text: "AI excels at speed, automation, pattern recognition and data analysis. It helps humans become more productive and efficient."
    },

    future: {
        title: "🚀 Future Of Work",
        text: "The future is not Human vs AI. The future belongs to people who know how to work with AI, adapt continuously and create meaningful impact."
    }

};


/* ===========================
   CONTENT SWITCHER
=========================== */

function showContent(section){

    const title =
    document.getElementById("title");

    const content =
    document.getElementById("content");

    const card =
    document.querySelector(".thumbnail");

    title.style.opacity = "0";
    content.style.opacity = "0";

    setTimeout(() => {

        title.innerHTML =
        contentData[section].title;

        content.innerHTML =
        contentData[section].text;

        title.style.opacity = "1";
        content.style.opacity = "1";

    },300);

    switch(section){

        case "student":
            card.style.boxShadow =
            "0 0 40px rgba(59,130,246,.4)";
            break;

        case "interview":
            card.style.boxShadow =
            "0 0 40px rgba(168,85,247,.4)";
            break;

        case "human":
            card.style.boxShadow =
            "0 0 40px rgba(16,185,129,.4)";
            break;

        case "ai":
            card.style.boxShadow =
            "0 0 40px rgba(0,212,255,.4)";
            break;

        case "future":
            card.style.boxShadow =
            "0 0 40px rgba(251,191,36,.4)";
            break;

    }

}


/* ===========================
   PAGE LOAD ANIMATION
=========================== */

window.addEventListener("load", () => {

    const left =
    document.querySelector(".hero-left");

    const right =
    document.querySelector(".hero-right");

    left.style.transform =
    "translateX(0)";

    right.style.transform =
    "translateX(0)";

    left.style.opacity = "1";
    right.style.opacity = "1";

});


/* ===========================
   PARALLAX EFFECT
=========================== */

document.addEventListener("mousemove",(e)=>{

    const card =
    document.querySelector(".thumbnail");

    const x =
    (window.innerWidth / 2 - e.clientX) / 45;

    const y =
    (window.innerHeight / 2 - e.clientY) / 45;

    card.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;

});


/* ===========================
   BUTTON ACTIVE EFFECT
=========================== */

const buttons =
document.querySelectorAll(".buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn =>
            btn.classList.remove("active-btn")
        );

        button.classList.add("active-btn");

    });

});


/* ===========================
   AUTO START CONTENT
=========================== */

setTimeout(() => {

    showContent("future");

},500);


/* ===========================
   LOGO GLOW ANIMATION
=========================== */

const logo =
document.querySelector(".logo");

setInterval(() => {

    logo.style.textShadow =
    "0 0 25px #00D4FF";

    setTimeout(() => {

        logo.style.textShadow =
        "0 0 10px #00D4FF";

    },800);

},2500);


console.log("VS VisionSync Loaded 🚀");