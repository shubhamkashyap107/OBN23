// const head1 = document.getElementById("heading1")
// console.dir(head1)

// const head2 = document.getElementsByClassName("heading2")
// console.log(head2)

// const allHeading = document.getElementsByTagName("h1")
// console.log(allHeading)

// const qs1 = document.querySelector("#heading1")
// console.log(qs1)

// const qs2 = document.querySelector(".heading2")
// console.log(qs2)

// const qs3 = document.querySelectorAll("#heading1")
// console.log(qs3)




// const box = document.getElementById("box")

// box.innerText = "this text is written in JS"
// box.innerHTML = "sample text"
// box.textContent = "sample 2"



// console.log(box.innerText)
// console.log(box.innerHTML)
// console.log(box.textContent)


// box.innerText = "<li>Apple</li>"
// box.textContent = "<li>Apple</li>"
// box.innerHTML = "<li>Apple</li>"
// box.innerHTML = "<li>Bat</li>"


// const b = document.getElementById("box")

// b.style.backgroundColor = "red"
// b.style.border = "2px solid black"


// const bId = b.getAttribute("id")
// console.log(bId)

// b.setAttribute("class", "dabba")
// b.setAttribute("style", "background-color:red; color : white")


const box = document.getElementById("box")

const pTag = document.createElement("p")
pTag.innerText = "Hello from JS"

box.appendChild(pTag)

