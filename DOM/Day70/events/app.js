// const ipBar = document.getElementById("text")
// const display = document.getElementById("display")

// ipBar.addEventListener("focus", () => {
//     console.log("Input tag focused")
// })

// ipBar.addEventListener("blur", () => {
//     console.log("Input blurred")
// })


// ipBar.addEventListener("input", () => {
//     display.innerText = ipBar.value
// })

// ipBar.addEventListener("change", () => {
//     console.dir(ipBar.value)
// })



// const form = document.getElementById("form")
// const username = document.getElementById("un")


// form.addEventListener("submit", (e) => {
//     e.preventDefault()
// })



const sidebar = document.getElementById("sidebar")

sidebar.addEventListener("mouseenter", () => {
    sidebar.style.width = "15vw"
})


sidebar.addEventListener("mouseleave", () => {
    sidebar.style.width = "5vw"
})