const button = document.getElementById("btn")
const titleInput = document.getElementById("title")
const descInput = document.getElementById("desc")
const display = document.getElementById("display")


const data = JSON.parse(localStorage.getItem("tasks")) ?? []


for(let item of data)
{
    const card = document.createElement("article")
    card.classList.add("card")

    const textBox = document.createElement("div")
    textBox.classList.add("textbox")

    const btnBox = document.createElement("div")
    btnBox.classList.add("btnbox")

    const titleBox = document.createElement("p")
    titleBox.classList.add("titlebox")

    const descBox = document.createElement("p")
    descBox.classList.add("descbox")

    const delBtn = document.createElement("button")

     delBtn.addEventListener("click", () => {

        const data = JSON.parse(localStorage.getItem("tasks")) ?? []

        const filteredData = data.filter((i) => {
            return i.id != item.id
        })

        console.log(filteredData)
        localStorage.setItem("tasks", JSON.stringify(filteredData))


        card.remove()
    })

    delBtn.classList.add("delbtn")

    const isCompletedCheckbox = document.createElement("input")
    isCompletedCheckbox.type = "checkbox"
    isCompletedCheckbox.classList.add("iscompletedcheckbox")
    isCompletedCheckbox.checked = item.isCompleted

    isCompletedCheckbox.addEventListener("input", (e) => {
        const data = JSON.parse(localStorage.getItem("tasks")) ?? []

        const newData = data.map((i) => {
            if(i.id == item.id)
            {
                i.isCompleted = !i.isCompleted
            }
            return i
        })

        localStorage.setItem("tasks", JSON.stringify(newData))

        if(e.target.checked)
        {

            titleBox.style.textDecoration = "line-through"
            descBox.style.textDecoration = "line-through"
        }
        else
        {
            titleBox.style.textDecoration = "none"
            descBox.style.textDecoration = "none"
        }

    })


    titleBox.innerText = item.title
    descBox.innerText = item.desc
    delBtn.innerText = "X"


    textBox.append(titleBox, descBox)
    btnBox.append(delBtn, isCompletedCheckbox)
    card.append(textBox, btnBox)
    display.append(card)
}


button.addEventListener("click", () => {
    if(!titleInput.value.trim()  || !descInput.value.trim())
    {
        alert("Please enter all the fields")
        return
    }

    const id = Date.now()

    const card = document.createElement("article")
    card.classList.add("card")

    const textBox = document.createElement("div")
    textBox.classList.add("textbox")

    const btnBox = document.createElement("div")
    btnBox.classList.add("btnbox")

    const titleBox = document.createElement("p")
    titleBox.classList.add("titlebox")

    const descBox = document.createElement("p")
    descBox.classList.add("descbox")

    const delBtn = document.createElement("button")

    delBtn.addEventListener("click", () => {
        const data = JSON.parse(localStorage.getItem("tasks")) ?? []

        const filteredData = data.filter((item) => {
            return item.id != id
        })

        console.log(filteredData)
        localStorage.setItem("tasks", JSON.stringify(filteredData))


        card.remove()
    })

    delBtn.classList.add("delbtn")

    const isCompletedCheckbox = document.createElement("input")
    isCompletedCheckbox.type = "checkbox"
    isCompletedCheckbox.classList.add("iscompletedcheckbox")

    isCompletedCheckbox.addEventListener("input", (e) => {


        const data = JSON.parse(localStorage.getItem("tasks")) ?? []

        const newData = data.map((i) => {
            if(i.id == id)
            {
                i.isCompleted = !i.isCompleted
            }
            return i
        })

        localStorage.setItem("tasks", JSON.stringify(newData))


        if(e.target.checked)
        {
            titleBox.style.textDecoration = "line-through"
            descBox.style.textDecoration = "line-through"
        }
        else
        {
            titleBox.style.textDecoration = "none"
            descBox.style.textDecoration = "none"
        }

    })

    titleBox.innerText = titleInput.value.trim()
    descBox.innerText = descInput.value.trim()
    delBtn.innerText = "X"


    textBox.append(titleBox, descBox)
    btnBox.append(delBtn, isCompletedCheckbox)
    card.append(textBox, btnBox)
    display.append(card)

    const data = JSON.parse(localStorage.getItem("tasks")) ?? []

    data.push({
        title : titleInput.value.trim(),
        desc : descInput.value.trim(),
        isCompleted : false,
        id
    })

    localStorage.setItem("tasks", JSON.stringify(data))



    titleInput.value = ""
    descInput.value = ""



})
