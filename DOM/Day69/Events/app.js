// const moon = document.getElementById("moon")
// const sun = document.getElementById("sun")
const text = document.getElementById("text")
const btn = document.getElementById("btn")

btn.addEventListener("click", () => {
    if(btn.innerText.toLowerCase() == "dark mode")
    {
        document.body.style.backgroundColor = "black"
        text.style.color = "white"
        btn.innerText = "Light Mode"
    }
    else
    {
        document.body.style.backgroundColor = "white"
        text.style.color = "black"
        btn.innerText = "Dark Mode"
    }
})


// moon.addEventListener("click", () => {
//     text.style.color = "white"
//     document.body.style.backgroundColor = "black"
// })


// sun.addEventListener("click", () => {
//     text.style.color = "black"
//     document.body.style.backgroundColor = "white"
// })


