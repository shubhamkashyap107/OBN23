const parent = document.getElementById("parent")
const middle = document.getElementById("middle")
const child = document.getElementById("child")


parent.addEventListener("click", (e) => {
    e.stopPropagation
    console.log("Parent clicked")
})

middle.addEventListener("click", (e) => {
    e.stopPropagation()
    console.log("Middle clicked")
})

child.addEventListener("click", (e) => {
    e.stopPropagation()
    console.log("Child clicked")
})

