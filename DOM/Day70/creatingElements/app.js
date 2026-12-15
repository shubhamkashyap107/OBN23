const text = document.getElementById("text")
const list = document.getElementById("list")
const btn = document.getElementById("btn")
const delBtn = document.getElementById("del")
const box = document.getElementById("box")

btn.addEventListener("click", () => {
    if(!text.value)
    {
        alert("Please enter some text")
        return
    }

    // list.innerHTML = list.innerHTML + `<li>${text.value}</li>`
    const listItem = document.createElement("li")

    listItem.addEventListener("click", () => {
        listItem.remove()
    })



    listItem.innerText = text.value
    list.append(listItem) // you can add string and node as well, can add multiple nodes at same time (newer) 
    // list.appendChild("my string") // only works with nodes (older)

    text.value = ""
})


delBtn.addEventListener("click", () => {
    box.remove()
})
